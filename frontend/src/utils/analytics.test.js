import { test } from 'node:test';
import assert from 'node:assert/strict';
import { WHATSAPP_LINK } from './analytics.js';

test('WhatsApp chat links are tracked, look-alikes are not', () => {
  for (const href of ['https://wa.me/910000000000', 'https://wa.me/910000000000?text=RFQ', 'https://api.whatsapp.com/send?phone=910000000000', '//wa.me/910000000000', 'HTTPS://WA.ME/91']) {
    assert.ok(WHATSAPP_LINK.test(href), href);
  }
  for (const href of ['https://wa.me.example.com/x', 'https://example.com/?u=https://wa.me/1', '/wa.me/', 'tel:+918291366340', 'mailto:info@steelmanufacturer.in']) {
    assert.ok(!WHATSAPP_LINK.test(href), href);
  }
});
