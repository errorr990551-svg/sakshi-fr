// Rules for the timed enquiry popup. It opens on every page (owner, 25 Dec 2026), once the visitor
// has had the page in view for POPUP_DELAY seconds. Not right away: Google may rank a page lower when
// a popup hides it from a visitor coming from search
// (developers.google.com/search/blog/2016/08/helping-users-easily-access-content-on).
export const POPUP_DELAY = 10;

// Typing in a field, a quote form on the page with text in it, or a video playing: wait, don't cover it
export const visitorIsBusy = () =>
  Boolean(document.activeElement?.matches('input, textarea, select')) ||
  [...document.querySelectorAll('.rfq-form .form-input')].some((field) => field.value) ||
  [...document.querySelectorAll('video[controls]')].some((video) => !video.paused);

// An RFQ sent in this visit: no more timed popups until the next visit
export const markRfqSent = () => {
  try { sessionStorage.setItem('rfqSent', 'true'); } catch { /* storage blocked */ }
};
export const rfqSent = () => {
  try { return sessionStorage.getItem('rfqSent') === 'true'; } catch { return false; }
};
