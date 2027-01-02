// The enquiry popup opens at once on every page (App.jsx). Owner's choice, 2 Jan 2027: Google may rank a
// page lower on mobile when a popup covers it for a visitor coming from search
// (developers.google.com/search/blog/2016/08/helping-users-easily-access-content-on).

// An RFQ sent in this visit: no more automatic popups until the next visit
export const markRfqSent = () => {
  try { sessionStorage.setItem('rfqSent', 'true'); } catch { /* storage blocked */ }
};
export const rfqSent = () => {
  try { return sessionStorage.getItem('rfqSent') === 'true'; } catch { return false; }
};
