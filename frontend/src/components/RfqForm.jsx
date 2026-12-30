import { useState, useId } from 'react';
import { CheckCircle2, Loader2, AlertCircle, Phone, MessageCircle, Mail, MapPin, Gift, Clock, ArrowRight } from 'lucide-react';
import { trackEvent, trackLeadSubmission } from '../utils/analytics';
import { ADDRESS_LINE } from '../data/business.js';
import { EMPTY_RFQ, RFQ_VERSION, productInterest, rfqErrors, isBot, toPayload } from '../utils/rfq.js';
import { markRfqSent } from '../utils/enquiryPopup.js';
import { agentApis, API_BASE_URL } from '../utils/agentBrowser.js';

// One RFQ form for the pop-up and every on-page form: name, phone, email, location, requirements.
// prefill: { name, phone, message } typed elsewhere (calculator, old cards)
export default function RfqForm({ formType, product = '', prefill = null, onDone, onUnlockContact = () => {} }) {
  const uid = useId();
  const [data, setData] = useState(() => ({
    ...EMPTY_RFQ,
    name: prefill?.name || '',
    phone: prefill?.phone || '',
    requirements: prefill?.message || ''
  }));
  const [errors, setErrors] = useState({});
  const [started, setStarted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const page = typeof window === 'undefined' ? '' : window.location.pathname;
  const id = (name) => `${uid}-${name}`;

  // Counted on first touch, not on render: inline forms render on every page view
  const markStarted = () => {
    if (started) return;
    setStarted(true);
    trackEvent('rfq_start', { form_name: formType, page, rfq_version: RFQ_VERSION });
  };

  const set = (name, value) => {
    markStarted();
    setData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };
  const onChange = (e) => set(e.target.name, e.target.value);

  // Returns what happened in one sentence: an AI agent that filled in the form gets it as its answer
  const send = async () => {
    if (isSubmitting) return 'The quote request is being sent.';
    setSubmitError('');
    const errs = rfqErrors(data);
    setErrors(errs);
    if (Object.keys(errs).length) return `Not sent yet: ${Object.values(errs).join('; ')}.`;
    // Bot filled the hidden field: show success, send nothing. A buyer's AI agent also sees that field
    // (the form is a tool for it, see toolname below), so in such a browser it never blocks an enquiry.
    if (isBot(data) && !agentApis().length) { setIsSubmitted(true); return ''; }

    setIsSubmitting(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(toPayload(data, page, product))
      });
      const res = await response.json();
      if (response.ok && res.success) {
        setIsSubmitted(true);
        // The RFQ was sent: a blocked storage must not turn that into an error message
        try { localStorage.setItem('contactDetailsUnlocked', 'true'); } catch { /* storage blocked */ }
        markRfqSent();
        trackLeadSubmission({
          formType,
          product: productInterest(product),
          location: data.location,
          rfqVersion: RFQ_VERSION
        });
        onUnlockContact();
        return 'The quote request was sent to Sakshi Forge. The quotation comes by email.';
      }
      const problem = res?.message || 'Failed to send your RFQ. Please try again.';
      setSubmitError(problem);
      return problem;
    } catch (err) {
      console.error('API Error submitting RFQ form:', err);
      const problem = 'Unable to connect to server. Please check your connection and try again.';
      setSubmitError(problem);
      return problem;
    } finally {
      setIsSubmitting(false);
    }
  };

  const submit = (e) => {
    e.preventDefault();
    const outcome = send();
    if (e.nativeEvent.agentInvoked) e.nativeEvent.respondWith(outcome);
  };

  if (isSubmitted) {
    return (
      <div className="success-banner rfq-success" role="status">
        <div className="success-icon-circle"><CheckCircle2 size={40} style={{ color: 'var(--primary-yellow)' }} /></div>
        <h3>Got it, {data.name.trim()}.</h3>
        <p>Your quote is on its way within 30 minutes.</p>
        <div className="rfq-contact">
          {/* The only place the phone and WhatsApp show: after the RFQ is sent (GA4 phone_call_click / whatsapp_click via utils/analytics.js) */}
          <div><Phone size={16} /> <a href="tel:+918291366340" data-placement="rfq_thank_you" data-form-name={formType}>+91 82913 66340</a></div>
          <div><MessageCircle size={16} /> <a href="https://wa.me/918291366340" target="_blank" rel="noopener noreferrer" data-placement="rfq_thank_you" data-form-name={formType}>Chat on WhatsApp</a></div>
          <div><Mail size={16} /> <a href="mailto:info@steelmanufacturer.in">info@steelmanufacturer.in</a> · <a href="mailto:sakshiforge1737@gmail.com">sakshiforge1737@gmail.com</a></div>
          <div><MapPin size={16} /> <span>{ADDRESS_LINE}</span></div>
        </div>
        {onDone && <button type="button" onClick={onDone} className="btn btn-primary">Done</button>}
      </div>
    );
  }

  const Err = ({ name }) => (errors[name] ? <span className="form-error-msg" id={id(`${name}-err`)}>{errors[name]}</span> : null);
  const input = (name, placeholder, type = 'text', extra = {}) => (
    <div className="form-group">
      <label htmlFor={id(name)} className="sr-only">{placeholder}</label>
      <input id={id(name)} name={name} type={type} required placeholder={placeholder} value={data[name]} onChange={onChange}
        onFocus={markStarted} className={`form-input ${errors[name] ? 'error' : ''}`}
        aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? id(`${name}-err`) : undefined} {...extra} />
      <Err name={name} />
    </div>
  );

  return (
    <div className="rfq">
      <div className="rfq-badges">
        <span className="rfq-badge"><Clock size={14} /> Quote in 30 minutes, 24×7</span>
        <span className="rfq-badge"><Gift size={14} /> ₹500 Amazon gift card when your RFQ becomes an order</span>
      </div>

      {submitError && (
        <div className="rfq-alert" role="alert"><AlertCircle size={16} /> <span>{submitError}</span></div>
      )}

      {/* toolname and the descriptions let an AI agent in the buyer's browser fill in the form (WebMCP); the buyer presses the button */}
      <form onSubmit={submit} className="enquiry-form rfq-form" noValidate
        toolname={formType.endsWith('_modal') ? 'request_quote_popup' : 'request_quote'}
        tooldescription="Fill in the quote request to Sakshi Forge, Mumbai, for pipes, tubes, flanges, fittings, bars or fasteners. The buyer checks the form and presses the button to send it.">
        <div className="form-group-row">
          {input('name', 'Your name *', 'text', { autoComplete: 'name', toolparamdescription: 'Name of the buyer or contact person' })}
          {input('phone', 'Phone number *', 'tel', { autoComplete: 'tel', toolparamdescription: "Buyer's phone number, with country code outside India" })}
        </div>
        <div className="form-group-row">
          {input('email', 'Email *', 'email', { autoComplete: 'email', toolparamdescription: 'Email address that gets the quotation' })}
          {input('location', 'Location (city) *', 'text', { autoComplete: 'address-level2', toolparamdescription: 'City of delivery, with the country if outside India' })}
        </div>
        <div className="form-group">
          <label htmlFor={id('requirements')} className="sr-only">Requirements</label>
          <textarea id={id('requirements')} name="requirements" required rows={3} value={data.requirements} onChange={onChange}
            onFocus={markStarted} className={`form-input ${errors.requirements ? 'error' : ''}`}
            placeholder="Requirements * (product, grade, size, quantity)"
            toolparamdescription="Product, grade, standard, size with schedule or pressure class, quantity, finish, certificates and tests"
            aria-invalid={Boolean(errors.requirements)} aria-describedby={errors.requirements ? id('requirements-err') : undefined} />
          <Err name="requirements" />
        </div>
        <div className="rfq-hp" aria-hidden="true">
          <label htmlFor={id('website')}>Website</label>
          <input id={id('website')} name="website" type="text" tabIndex={-1} autoComplete="off" value={data.website} onChange={onChange}
            toolparamdescription="Leave this empty: it only catches spam robots" />
        </div>
        <button type="submit" disabled={isSubmitting} className="btn btn-primary rfq-submit">
          {isSubmitting ? <><Loader2 size={18} className="rfq-spin" /> Sending...</> : <>Get my quote in 30 minutes <ArrowRight size={16} /></>}
        </button>
        <p className="rfq-fine">Gift card: paid by email after the order is confirmed. One card per order.</p>
      </form>
    </div>
  );
}
