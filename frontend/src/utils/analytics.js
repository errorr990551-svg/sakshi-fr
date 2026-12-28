/**
 * Google Analytics 4 (GA4) & GTM Conversion & Key Event Tracking Utility
 * steelmanufacturer.in - Sakshi Forge
 */

// Helper to safely invoke gtag
export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;

  // Tracking must never break the page: an RFQ submit calls this before it unlocks the contact details
  try {
    // Initialize dataLayer if missing
    window.dataLayer = window.dataLayer || [];

    // 1. Send via gtag if available
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }

    // 2. Also push event object directly to GTM dataLayer for GTM triggers
    window.dataLayer.push({
      event: eventName,
      ...params,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    if (import.meta.env.DEV) console.warn(`[GA4 Track Event failed]: ${eventName}`, err);
  }

  if (import.meta.env.DEV) {
    console.log(`[GA4 Track Event]: ${eventName}`, params);
  }
}

/**
 * Key Event: Lead Submission (Contact Form / RFQ / Quick Enquiry)
 * GA4 Standard Event: generate_lead
 */
export function trackLeadSubmission({ formType = 'general_enquiry', product = '', company = '', location = '', rfqVersion = '' }) {
  trackEvent('generate_lead', {
    event_category: 'Lead Generation',
    event_label: formType,
    form_name: formType,
    product_interest: product || 'General Inquiry',
    company_name: company || 'Not Provided',
    user_location: location || 'Not Provided',
    ...(rfqVersion && { rfq_version: rfqVersion }),
    currency: 'INR',
    value: 5000 // Nominal estimated B2B order value for conversion weighting
  });
}

/**
 * Key Event: Quote Request Button Click / Modal Open
 */
export function trackQuoteRequest({ product = '', source = 'button' }) {
  trackEvent('quote_request', {
    event_category: 'Inquiry',
    event_label: product || 'General Product',
    product_name: product,
    source: source
  });
}

/**
 * Phone link click. The number shows only after an RFQ is sent (RfqForm thank-you state).
 */
export function trackPhoneClick(phoneNumber, placement = 'unknown', formName = '') {
  trackEvent('phone_call_click', {
    event_category: 'Contact',
    event_label: phoneNumber,
    contact_method: 'phone',
    phone_number: phoneNumber,
    placement: placement,
    ...(formName && { form_name: formName })
  });
}

/**
 * Key Event: Direct Email Click
 */
export function trackEmailClick(emailAddress, placement = 'unknown') {
  trackEvent('email_click', {
    event_category: 'Contact',
    event_label: emailAddress,
    contact_method: 'email',
    email_address: emailAddress,
    placement: placement
  });
}

/**
 * WhatsApp chat link click (wa.me or api.whatsapp.com). The link shows only after an RFQ is sent,
 * so generate_lead stays the lead event and this one records the follow-up contact.
 */
export function trackWhatsAppClick(linkUrl, placement = 'unknown', formName = '') {
  trackEvent('whatsapp_click', {
    event_category: 'Contact',
    contact_method: 'whatsapp',
    link_url: linkUrl,
    page_path: window.location.pathname,
    placement: placement,
    ...(formName && { form_name: formName })
  });
}

export const WHATSAPP_LINK = /^(?:https?:)?\/\/(?:wa\.me|api\.whatsapp\.com)(?:[/?#]|$)/i;

/**
 * Key Event: Catalogue Download
 */
export function trackCatalogueDownload(fileName = 'Sakshi_Forge_Master_Product_Catalogue.pdf') {
  trackEvent('file_download', {
    event_category: 'Downloads',
    event_label: fileName,
    file_name: fileName,
    file_extension: 'pdf'
  });
}

/**
 * Global auto-binder for tel:, mailto:, WhatsApp and PDF download clicks sitewide.
 * One delegated listener on document, so links shown later (after "Show Contact Details",
 * in the RFQ success box) are tracked too.
 */
export function initGlobalClickTracking() {
  if (typeof window === 'undefined') return;

  // Capture phase: the enquiry modal stops click propagation, which hid its phone and email links from a bubbling listener
  document.addEventListener('click', (e) => {
    const target = e.target instanceof Element ? e.target.closest('a[href]') : null;
    if (!target) return;

    const href = target.getAttribute('href') || '';

    // Track phone clicks
    if (href.startsWith('tel:')) {
      const phone = href.replace('tel:', '');
      trackPhoneClick(phone, target.dataset.placement || target.className || 'link', target.dataset.formName);
    }

    // Track email clicks
    else if (href.startsWith('mailto:')) {
      const email = href.replace('mailto:', '');
      trackEmailClick(email, target.dataset.placement || target.className || 'link');
    }

    // Track WhatsApp chat clicks
    else if (WHATSAPP_LINK.test(href)) {
      trackWhatsAppClick(target.href, target.dataset.placement || target.className || 'link', target.dataset.formName);
    }

    // Track catalogue PDF download clicks
    else if (href.endsWith('.pdf')) {
      trackCatalogueDownload(href.split('/').pop());
    }
  }, true);
}
