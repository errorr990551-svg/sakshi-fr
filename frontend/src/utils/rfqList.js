// Buyer's RFQ list, kept only in this browser (localStorage). Shared by product pages and /procurement-tools/.
export const RFQ_KEY = 'rfqList';
export const RFQ_EVENT = 'rfqlist-change';

export function loadRfq() {
  try {
    const v = JSON.parse(window.localStorage.getItem(RFQ_KEY) || '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

export function saveRfq(list) {
  try {
    window.localStorage.setItem(RFQ_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(RFQ_EVENT));
    return true;
  } catch {
    return false;
  }
}

export function addRfq(item) {
  const list = loadRfq();
  if (list.some((x) => x.product === item.product)) return { list, added: false };
  const next = [...list, { size: '', qty: '', note: '', ...item }];
  return { list: next, added: saveRfq(next) };
}

const COLS = [['product', 'Product'], ['grade', 'Grade'], ['standard', 'Standard'], ['size', 'Size'], ['qty', 'Qty'], ['unit', 'Unit'], ['note', 'Note']];

export function rfqText(list) {
  return list.map((x, i) => {
    const bits = [x.product, x.grade && `Grade ${x.grade}`, x.standard, x.size && `Size ${x.size}`, x.qty && `Qty ${x.qty} ${x.unit || ''}`.trim(), x.note].filter(Boolean);
    return `${i + 1}. ${bits.join(' | ')}`;
  }).join('\n');
}

const cell = (v) => {
  const s = String(v ?? '');
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export function rfqCsv(list) {
  return [COLS.map((c) => c[1]).join(','), ...list.map((x) => COLS.map((c) => cell(x[c[0]])).join(','))].join('\n');
}

// Landed cost per unit of one quote. Every input is the buyer's own number; nothing is assumed.
// credit days lower the cost by the money saved: price × annual rate × days / 365.
export function landedCost({ price = 0, qty = 0, freight = 0, packing = 0, gst = 0, creditDays = 0, rate = 0 }) {
  const p = +price || 0;
  const q = +qty || 0;
  if (!p || !q) return null;
  const goods = p * q;
  const extras = (+freight || 0) + (+packing || 0);
  const tax = (goods + extras) * (+gst || 0) / 100;
  const credit = goods * (+rate || 0) / 100 * (+creditDays || 0) / 365;
  const total = goods + extras + tax - credit;
  return { total, perUnit: total / q, credit };
}
