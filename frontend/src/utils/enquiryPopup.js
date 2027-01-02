// Automatic enquiry popup, the same on every page (owner, 2 Jan 2027):
// 1. at once on the first page of a visit,
// 2. once more after SECOND_AFTER seconds on the site (a page in view, the popup closed),
// 3. then no more in that visit. A popup the visitor opens with a button counts as one of the two.
// Never automatic after an RFQ was sent in the visit. A visit ends after 30 minutes with no page in view,
// and one visit is shared by all pages and tabs of the site (localStorage).
// Google may rank a page lower on mobile when a popup covers it for a visitor coming from search
// (developers.google.com/search/blog/2016/08/helping-users-easily-access-content-on).
export const SECOND_AFTER = 120;
export const VISIT_GAP = 30 * 60 * 1000;
const KEY = 'enquiryPopup';

// A visit: { last: ms when a page of the site was last in view, seconds on the site, shown: popups opened, sent }
export const currentVisit = (stored, now) =>
  stored && typeof stored.last === 'number' && now - stored.last < VISIT_GAP
    ? { seconds: 0, shown: 0, sent: false, ...stored }
    : { last: now, seconds: 0, shown: 0, sent: false };

export const popupDue = (visit) =>
  !visit.sent && (visit.shown === 0 || (visit.shown === 1 && visit.seconds >= SECOND_AFTER));

// null when the browser blocks storage
export const loadVisit = (now = Date.now()) => {
  let raw;
  try { raw = localStorage.getItem(KEY); } catch { return null; }
  let stored = null;
  try { stored = JSON.parse(raw); } catch { /* damaged: a new visit */ }
  return currentVisit(stored, now);
};
export const saveVisit = (visit) => {
  try { localStorage.setItem(KEY, JSON.stringify(visit)); } catch { /* storage blocked */ }
};
const updateVisit = (change) => {
  const visit = loadVisit();
  if (visit) { change(visit); saveVisit(visit); }
};
export const countPopupShown = () => updateVisit((visit) => { visit.shown += 1; });
// An RFQ sent: no more automatic popups in this visit
export const markRfqSent = () => updateVisit((visit) => { visit.sent = true; });

// Storage blocked: the popup may open only on a page the visitor didn't reach from another page of the site
export const cameFromSite = () => {
  try { return new URL(document.referrer).origin === window.location.origin; } catch { return false; }
};

// Typing in a field, a quote form on the page with text in it, or a video playing: wait, don't cover it
export const visitorIsBusy = () =>
  Boolean(document.activeElement?.matches('input, textarea, select')) ||
  [...document.querySelectorAll('.rfq-form .form-input')].some((field) => field.value) ||
  [...document.querySelectorAll('video[controls]')].some((video) => !video.paused);
