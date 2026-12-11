import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EMPTY_RFQ, productInterest, rfqErrors, isBot, buildRfqMessage, toPayload } from './rfq.js';

const full = { ...EMPTY_RFQ, name: 'Asha', phone: '+91 98200 12345', email: 'asha@acme.in', location: 'Pune',
  requirements: 'SS 316L EP pipe, 2" Sch 10, 200 m' };

test('the form needs all five fields, a real phone and a real email', () => {
  assert.deepEqual(Object.keys(rfqErrors(EMPTY_RFQ)), ['name', 'phone', 'email', 'location', 'requirements']);
  assert.deepEqual(Object.keys(rfqErrors({ ...EMPTY_RFQ, name: ' ', requirements: '\n' })), ['name', 'phone', 'email', 'location', 'requirements']);
  assert.equal(rfqErrors({ ...full, phone: '12345' }).phone, 'Valid phone number is required');
  assert.equal(rfqErrors({ ...full, email: 'asha@' }).email, 'Valid email is required');
  assert.deepEqual(rfqErrors({ ...full, phone: '(022) 2345-6789' }), {});
  assert.deepEqual(rfqErrors(full), {});
});

test('honeypot flags bots only', () => {
  assert.equal(isBot(full), false);
  assert.equal(isBot({ ...full, website: 'http://spam' }), true);
});

test('payload carries the requirements inside the message the Worker requires', () => {
  const p = toPayload(full, '/electropolished-pipes/');
  assert.deepEqual(Object.keys(p), ['name', 'email', 'phone', 'location', 'message']);
  assert.equal(p.location, 'Pune');
  assert.equal(p.message, 'RFQ (gift card + 30-minute quote test)\nRequirements: SS 316L EP pipe, 2" Sch 10, 200 m\nPage: /electropolished-pipes/');
  assert.match(toPayload(full, '/', 'RFQ for Pune').message, /\nClicked: RFQ for Pune$/);
  assert.match(buildRfqMessage({ ...full, requirements: '  304 flanges\nNPS 4 Class 150  ' }), /\nRequirements: 304 flanges\nNPS 4 Class 150$/);
});

test('productInterest keeps product labels and drops labels that name a place on the site', () => {
  assert.equal(productInterest('SS 316L Electropolished Pipe'), 'SS 316L Electropolished Pipe');
  assert.equal(productInterest('About Page Hero Quote'), '');
  assert.equal(productInterest('RFQ for Pune'), '');
  assert.equal(productInterest(''), '');
});
