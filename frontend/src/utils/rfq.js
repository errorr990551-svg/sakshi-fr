// Pure helpers for the shared RFQ form (RfqForm.jsx). No React, so node --test can run them.

// Sent with every RFQ analytics event, so reports can tell this form from the earlier 2-step one
export const RFQ_VERSION = 'simple_form';

export const EMPTY_RFQ = {
  name: '', phone: '', email: '', location: '', requirements: '',
  website: '' // honeypot: hidden from people, bots fill it
};

// Button labels that name a place on the site, not a product ("About Page Hero Quote", "RFQ for Pune")
const NOT_PRODUCT = /quote|rfq|request|contact|inquiry|enquiry|page\b|general|download|catalogue|calc:/i;

// The product a quote button names, for analytics; '' when the label names a place on the site
export const productInterest = (label = '') => (NOT_PRODUCT.test(String(label)) ? '' : String(label).trim());

export function rfqErrors(d) {
  const e = {};
  if (!d.name.trim()) e.name = 'Name is required';
  if (!d.phone.trim()) e.phone = 'Phone number is required';
  // Count digits, so "+91 022 2345 6789" or "(022) 2345-6789" are accepted
  else if (!/^\+?[\d\s().-]+$/.test(d.phone.trim()) || !/^\d{8,15}$/.test(d.phone.replace(/\D/g, ''))) e.phone = 'Valid phone number is required';
  if (!d.email.trim()) e.email = 'Email is required';
  else if (!/\S+@\S+\.\S+/.test(d.email)) e.email = 'Valid email is required';
  if (!d.location.trim()) e.location = 'Location is required';
  if (!d.requirements.trim()) e.requirements = 'Tell us what you need';
  return e;
}

export const isBot = (d) => Boolean(d.website && d.website.trim());

// The Worker takes one free-text message (required), so the requirements travel inside it (no backend change)
export function buildRfqMessage(d, page = '', source = '') {
  return [
    'RFQ (gift card + 30-minute quote test)',
    `Requirements: ${d.requirements.trim()}`,
    page && `Page: ${page}`,
    source && `Clicked: ${source}`
  ].filter(Boolean).join('\n');
}

export function toPayload(d, page = '', source = '') {
  return {
    name: d.name.trim(),
    email: d.email.trim(),
    phone: d.phone.trim(),
    location: d.location.trim(),
    message: buildRfqMessage(d, page, source)
  };
}
