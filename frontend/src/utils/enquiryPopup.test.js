import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SECOND_AFTER, VISIT_GAP, currentVisit, popupDue, loadVisit, saveVisit, countPopupShown, markRfqSent } from './enquiryPopup.js';

const visit = (change = {}) => ({ last: 1000, seconds: 0, shown: 0, sent: false, ...change });

test('popup: at once on the first page, once more after 2 minutes, then never', () => {
  assert.equal(SECOND_AFTER, 120);
  assert.equal(popupDue(visit()), true); // first page of the visit
  assert.equal(popupDue(visit({ shown: 1, seconds: 5 })), false); // next pages
  assert.equal(popupDue(visit({ shown: 1, seconds: 119.9 })), false);
  assert.equal(popupDue(visit({ shown: 1, seconds: 120 })), true); // 2 minutes on the site
  assert.equal(popupDue(visit({ shown: 2, seconds: 5000 })), false); // shown twice: never again
  assert.equal(popupDue(visit({ sent: true })), false); // RFQ sent: never
  assert.equal(popupDue(visit({ shown: 1, seconds: 500, sent: true })), false);
});

test('a visit ends after 30 minutes with no page in view', () => {
  const stored = visit({ shown: 2, seconds: 300, sent: true });
  assert.deepEqual(currentVisit(stored, 1000 + VISIT_GAP - 1), stored);
  assert.deepEqual(currentVisit(stored, 1000 + VISIT_GAP), visit({ last: 1000 + VISIT_GAP }));
  for (const bad of [null, 5, 'x', {}, { last: 'x' }]) assert.deepEqual(currentVisit(bad, 7), visit({ last: 7 }));
});

test('visit is stored; blocked or damaged storage does not break the page', () => {
  const store = {};
  globalThis.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = String(v); } };
  const now = Date.now();
  assert.deepEqual(loadVisit(now), visit({ last: now }));
  saveVisit(visit({ last: now }));
  countPopupShown();
  markRfqSent();
  const saved = loadVisit(now);
  assert.equal(saved.shown, 1);
  assert.equal(saved.sent, true);
  store.enquiryPopup = '{damaged';
  assert.deepEqual(loadVisit(now), visit({ last: now }));
  globalThis.localStorage = { getItem: () => { throw new Error('blocked'); }, setItem: () => { throw new Error('blocked'); } };
  assert.equal(loadVisit(now), null);
  assert.doesNotThrow(() => { countPopupShown(); markRfqSent(); saveVisit(visit()); });
  delete globalThis.localStorage;
});
