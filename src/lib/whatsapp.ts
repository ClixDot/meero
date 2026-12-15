type Contact = { whatsappNumber: string; whatsappMessage: string };

/** Digits with country code, as wa.me needs. A bare 10-digit Indian mobile gets 91 added. */
const waDigits = (number: string) => {
  const digits = number.replace(/\D/g, '').replace(/^0+/, '');
  return digits.length === 10 && !number.trim().startsWith('+') ? `91${digits}` : digits;
};

/** Every WhatsApp button is built from the one number set in the admin. */
export const whatsappHref = (contact: Contact, message = contact.whatsappMessage) =>
  `https://wa.me/${waDigits(contact.whatsappNumber)}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

/** The WhatsApp number as shown to visitors. */
export const whatsappLabel = ({ whatsappNumber }: Contact) =>
  /^\s*\d+\s*$/.test(whatsappNumber) ? `+${waDigits(whatsappNumber)}` : whatsappNumber;
