// Payments stay switched off until they go into the company's account, with booking
// terms and a refund policy in place. To turn them on, set NEXT_PUBLIC_PAYMENTS_OPEN=true
// (it is read at build time, so redeploy after changing it).
export const PAYMENTS_OPEN = process.env.NEXT_PUBLIC_PAYMENTS_OPEN === 'true';

export const CONTACT_EMAIL = 'upepoecosystem@gmail.com';

/** A mailto: link that registers interest in a session or plan while payments are closed. */
export function interestHref(what: string) {
  const subject = `Register my interest: ${what}`;
  const body = `Please let me know when booking opens for: ${what}\n\nName:\n`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
