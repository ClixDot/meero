import type React from 'react';

/**
 * Click handler for email links.
 * Opens the visitor's mail app (mailto:). If nothing takes over (typical on computers with no mail app set up –
 * the page keeps focus), it falls back to a Gmail compose window so the click always leads somewhere.
 * The link keeps its normal mailto: href, so right-click / copy / long-press still work.
 */
export function openMail(email: string) {
  return (e: React.MouseEvent<HTMLElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    window.location.href = `mailto:${email}`;
    window.setTimeout(() => {
      if (document.visibilityState === 'visible' && document.hasFocus()) {
        window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`, '_blank', 'noopener,noreferrer');
      }
    }, 900);
  };
}
