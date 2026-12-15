/** Builds a tap-to-call link from the number shown on the page, so the two can never differ. */
export const telHref = (displayNumber: string) => `tel:${displayNumber.replace(/[^\d+]/g, '')}`;
