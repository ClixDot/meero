import nodemailer, { type SendMailOptions, type Transporter } from 'nodemailer';
import { Binary } from 'mongodb';
import { blobCol, kvCol } from './mongo';

/**
 * Email notifications through SMTP (Zoho Mail). Server-only; credentials come from the environment:
 *   SMTP_HOST (e.g. smtp.zoho.in), SMTP_PORT (465 = SSL, 587 = STARTTLS), SMTP_USER, SMTP_PASS (app password)
 *   MAIL_TO (optional, defaults to SMTP_USER), MAIL_CONFIRM_CANDIDATE=true (optional auto-reply to the candidate)
 * When SMTP is not configured nothing is sent and submissions still work normally.
 */
const esc = (v: unknown) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));
const clean = (v: unknown) => String(v ?? '').replace(/[\r\n]+/g, ' ').trim(); // header-safe

/**
 * Hosting providers often block one of the SMTP ports (many block 465 but allow 587, or the reverse).
 * So the configured port is tried first and the other standard ports are used automatically if it cannot connect.
 * The port that works is remembered for the next message.
 */
let workingPort: number | null = null;

const isConfigured = () => !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

function candidatePorts(): number[] {
  const configured = Number(process.env.SMTP_PORT) || 465;
  // 587 goes first: it is open on most hosts, whereas a blocked 465 costs a full timeout before the next try.
  return [...new Set([workingPort, 587, configured, 465, 2525].filter((p): p is number => !!p))];
}

/** One pooled transport per port: the TLS handshake and login are reused instead of repeated for every email. */
const pool = new Map<number, Transporter>();

function transportFor(port: number): Transporter {
  let transport = pool.get(port);
  if (!transport) {
    const secure = port === 465; // 465 = TLS from the start; every other port upgrades with STARTTLS (required)
    transport = nodemailer.createTransport({
      pool: true, maxConnections: 3,
      host: process.env.SMTP_HOST, port, secure, requireTLS: !secure,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      connectionTimeout: 6_000, greetingTimeout: 8_000, socketTimeout: 30_000,
    });
    pool.set(port, transport);
  }
  return transport;
}

const dropTransport = (port: number) => { pool.get(port)?.close(); pool.delete(port); };

async function send(message: SendMailOptions) {
  const tried: number[] = [];
  let lastError: unknown;
  for (const port of candidatePorts()) {
    try {
      const info = await transportFor(port).sendMail(message);
      workingPort = port;
      return { info, port };
    } catch (e) {
      lastError = e;
      tried.push(port);
      dropTransport(port); // never reuse a transport that just failed
      // Only move to another port when we never got connected - anything later could duplicate the email
      // (and a rejected login or address will not be fixed by a different port).
      if ((e as { command?: string }).command !== 'CONN') break;
      console.warn(`[mail] port ${port} unreachable, trying the next one`);
    }
  }
  workingPort = null;
  throw Object.assign(lastError as Error, { triedPorts: tried });
}

/**
 * Base URL for the links inside emails: the domain the visitor actually used, so it works on any connected domain.
 * Only known domains are accepted (the request's Host header can be forged, and these links go to staff).
 * Extra domains: comma-separated NEXT_PUBLIC_SITE_URL; the first one is the fallback.
 */
function siteUrl(requestHost?: string) {
  const known = [...(process.env.NEXT_PUBLIC_SITE_URL || '').split(','), 'https://www.meerohr.com', 'https://meerohr.com']
    .map((u) => u.trim().replace(/\/+$/, ''))
    .filter(Boolean);
  const host = requestHost?.split(',')[0].trim().toLowerCase();
  return known.find((u) => u.replace(/^https?:\/\//, '').toLowerCase() === host) ?? known[0];
}

function layout(title: string, rows: Array<[string, string]>, cta: { label: string; href: string }) {
  const tr = rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="padding:10px 14px;color:#6b7678;font-size:13px;width:150px;vertical-align:top;border-bottom:1px solid #eef2f1">${esc(k)}</td><td style="padding:10px 14px;color:#171b20;font-size:14px;font-weight:600;border-bottom:1px solid #eef2f1">${esc(v)}</td></tr>`)
    .join('');
  return `<div style="background:#f3f6f5;padding:24px;font-family:Segoe UI,Arial,sans-serif">
  <div style="max-width:600px;margin:auto;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #e1e9e7">
    <div style="background:#030027;padding:18px 24px;color:#fff;font-size:18px;font-weight:700">MEERO <span style="color:#21b8c1">Overseas HR</span></div>
    <div style="padding:22px 24px 8px"><h2 style="margin:0 0 4px;font-size:18px;color:#171b20">${esc(title)}</h2></div>
    <table style="width:100%;border-collapse:collapse;margin:8px 0 18px">${tr}</table>
    <div style="padding:0 24px 24px"><a href="${esc(cta.href)}" style="display:inline-block;background:#168f88;color:#fff;text-decoration:none;font-weight:700;font-size:14px;padding:11px 20px;border-radius:999px">${esc(cta.label)}</a></div>
  </div></div>`;
}

type Item = Record<string, any>;

export async function notifyNewRecord(kind: 'applications' | 'enquiries', item: Item, requestHost?: string): Promise<void> {
  if (!isConfigured()) { console.warn('[mail] SMTP is not configured - skipping notification'); return; }
  const from = process.env.SMTP_USER as string;
  const base = siteUrl(requestHost);
  const to = process.env.MAIL_TO || from;
  try {
    if (kind === 'applications') {
      const attachments: Array<{ filename: string; content: Buffer; contentType: string }> = [];
      if (item.hasCv) {
        const doc = await (await blobCol()).findOne({ _id: `cv/${item.id}` });
        if (doc) attachments.push({ filename: clean(item.cvFileName || doc.name || 'cv'), content: Buffer.from((doc.data as unknown as Binary).buffer), contentType: doc.type });
      }
      const { info, port } = await send({
        from: `"MEERO Careers" <${from}>`, to, replyTo: `"${clean(item.fullName).replace(/"/g, '')}" <${clean(item.email)}>`,
        subject: `New application: ${clean(item.fullName)} - ${clean(item.preferredJob) || 'General pool'}`,
        html: layout('New job application', [
          ['Candidate', item.fullName], ['Email', item.email], ['Mobile / WhatsApp', item.phone], ['Applying for', item.preferredJob],
          ['Qualification', item.qualification], ['Experience', item.experienceYears], ['Location', item.currentLocation], ['Reference', item.code],
          ['CV', attachments.length ? 'Attached to this email' : 'Not provided'],
        ], { label: 'Open in dashboard', href: `${base}/admin/applications` }),
        attachments,
      });
      console.log('[mail] application notification:', info.response, `(port ${port}, attachments: ${attachments.length})`);
      if (process.env.MAIL_CONFIRM_CANDIDATE === 'true') {
        await send({
          from: `"MEERO Overseas HR" <${from}>`, to: clean(item.email), replyTo: to,
          subject: 'We received your application - MEERO Overseas HR Consultancy',
          html: layout(`Thank you, ${clean(item.fullName)}`, [
            ['Applied for', item.preferredJob || 'General pool'], ['Reference', item.code],
            ['Next step', 'Our recruitment team will review your profile and contact you if it matches a verified client vacancy.'],
          ], { label: 'View open vacancies', href: `${base}/careers` }),
        });
      }
    } else {
      const { info, port } = await send({
        from: `"MEERO Website" <${from}>`, to, replyTo: `"${clean(item.name).replace(/"/g, '')}" <${clean(item.email)}>`,
        subject: `New enquiry: ${clean(item.subject) || clean(item.name)}`,
        html: layout('New website enquiry', [
          ['Name', item.name], ['Email', item.email], ['Phone', item.phone], ['Subject', item.subject], ['Message', item.message],
        ], { label: 'Open in dashboard', href: `${base}/admin/enquiries` }),
      });
      console.log('[mail] enquiry notification:', info.response, `(port ${port})`);
    }
  } catch (e) {
    const err = e as NodeJS.ErrnoException;
    console.error('[mail] could not send notification:', err.code, err.message);
    // Surface the failure in the dashboard activity log so a blocked/misconfigured mail server is never silent.
    try {
      const tried = (e as { triedPorts?: number[] }).triedPorts?.join(', ');
      const reason = (e as { command?: string }).command === 'CONN'
        ? `could not reach the mail server on ports ${tried} (the hosting provider is blocking outgoing email)`
        : err.code === 'EAUTH' ? 'mail login was rejected (check SMTP_USER / SMTP_PASS)' : (err.message || 'unknown error').slice(0, 120);
      await (await kvCol()).updateOne(
        { _id: 'activity' },
        { $push: { value: { $each: [{ id: `act-mail-${Date.now().toString(36)}`, at: new Date().toISOString(), actor: 'System', action: 'email notification failed:', target: reason, href: '/admin/settings' }], $position: 0, $slice: 200 } } as never },
        { upsert: true },
      );
    } catch { /* ignore */ }
  }
}
