// Draws a flange to scale as an SVG string: a section on top and the bolting face below it, with the main sizes.
// Used by the size finders and, through seo-autoresearch/scripts/flange-drawings.mjs, for the picture files.
const W = 480;
const C = { bg: '#11141b', ink: '#f3f4f6', soft: '#a9b1bd', line: '#eef1f5', dim: '#ffc107', bolt: '#ff8c42' };
const r2 = (v) => Math.round(v * 100) / 100;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

export const text = (x, y, s, { size = 16, fill = C.ink, anchor = 'middle', bold = false } = {}) =>
  `<text x="${r2(x)}" y="${r2(y)}" text-anchor="${anchor}" font-size="${size}"${bold ? ' font-weight="700"' : ''} fill="${fill}">${esc(s)}</text>`;
export const line = (x1, y1, x2, y2, { stroke = C.soft, w = 1, dash } = {}) =>
  `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const AXIS = '14 4 3 4';

// Dimension line with arrow heads. A label sits on a gap in a horizontal line, or beside it if the line is too short.
export function dimension(x1, y1, x2, y2, label = '', { size = 16, fill = C.dim } = {}) {
  const vertical = x1 === x2;
  const len = Math.abs(vertical ? y2 - y1 : x2 - x1);
  const a = Math.min(8, len / 2.5);
  const head = (x, y, s) => (vertical
    ? `<path d="M${r2(x)} ${r2(y)}l-3.5 ${s * a}h7z" fill="${fill}"/>`
    : `<path d="M${r2(x)} ${r2(y)}l${s * a} -3.5v7z" fill="${fill}"/>`);
  const mid = (x1 + x2) / 2;
  const gap = label ? label.length * size * 0.56 + 10 : 0;
  const fits = gap < len - 14;
  const stroke = { stroke: fill, w: 1.4 };
  const body = !gap || !fits
    ? line(x1, y1, x2, y2, stroke)
    : line(x1, y1, mid - gap / 2, y1, stroke) + line(mid + gap / 2, y1, x2, y1, stroke);
  return body + head(x1, y1, 1) + head(x2, y2, -1)
    + (label ? text(fits ? mid : x2 + 8, y1 + size * 0.35, label, { size, fill, bold: true, anchor: fits ? 'middle' : 'start' }) : '');
}

export function defs(id) {
  const hatch = (name, fg, bg, angle) => `<pattern id="${id}${name}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(${angle})"><rect width="7" height="7" fill="${bg}"/><line x1="0" y1="0" x2="0" y2="7" stroke="${fg}" stroke-width="1.6"/></pattern>`;
  return `<defs>${hatch('h', '#8e98a7', '#cfd5dd', 45)}${hatch('n', '#b98900', '#ffc107', 45)}${hatch('p', '#566173', '#7d8899', -45)}</defs>`;
}
export const svg = (id, height, title, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${height}" width="640" height="${Math.round((height * 640) / W)}" role="img" aria-labelledby="${id}t" font-family="Arial, Helvetica, sans-serif"><title id="${id}t">${esc(title)}</title>${defs(id)}<rect width="${W}" height="${height}" rx="12" fill="${C.bg}"/>${body}</svg>`;

// Section of one flange, hub up and gasket face down. `top` is the y of the weld end (or of the back of a blind).
// f: { od, t, rf, rfH, pcd, hole, hub, hubDia, pipe, bore } in mm; hub 0 = blind.
export function section(id, f, cx, top, s, { axis = true } = {}) {
  const h = Math.max(f.hub, f.t);
  const back = top + (h - f.t) * s;
  const front = top + h * s;
  const face = front + Math.max(f.rfH * s, 2);
  const half = (m) => {
    const x = (d) => r2(cx + (m * d * s) / 2);
    const inner = f.hub ? x(f.bore) : cx;
    const hub = f.hub ? `L${x(f.hubDia)} ${r2(back)}L${x(f.pipe)} ${r2(top + Math.min(8, (h - f.t) * s * 0.18))}L${x(f.pipe)} ${r2(top)}L${inner} ${r2(top)}` : `L${inner} ${r2(back)}`;
    return `<path d="M${x(f.od)} ${r2(front)}L${x(f.od)} ${r2(back)}${hub}L${inner} ${r2(face)}L${x(f.rf)} ${r2(face)}L${x(f.rf)} ${r2(front)}Z" fill="url(#${id}h)" stroke="${C.line}" stroke-width="1"/>`
      + `<rect x="${r2(cx + (m * f.pcd * s) / 2 - (f.hole * s) / 2)}" y="${r2(back)}" width="${r2(f.hole * s)}" height="${r2(front - back)}" fill="${C.bg}" stroke="${C.line}" stroke-width="1"/>`
      + line(cx + (m * f.pcd * s) / 2, back - 7, cx + (m * f.pcd * s) / 2, front + 7, { dash: '7 3 2 3' });
  };
  return { body: half(-1) + half(1) + (axis ? line(cx, top - 12, cx, face + 10, { dash: AXIS }) : ''), back, front, face };
}

// The bolting face seen from the gasket side; bolt holes straddle the centre lines
export function plan(f, cx, cy, s) {
  const circle = (d, extra) => `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2((d * s) / 2)}" ${extra}/>`;
  const holes = Array.from({ length: f.n }, (_, i) => {
    const a = (2 * Math.PI * (i + 0.5)) / f.n;
    return `<circle cx="${r2(cx + (f.pcd * s * Math.sin(a)) / 2)}" cy="${r2(cy - (f.pcd * s * Math.cos(a)) / 2)}" r="${r2((f.hole * s) / 2)}" fill="${C.bg}" stroke="${C.line}" stroke-width="1"/>`;
  }).join('');
  const arm = (f.od * s) / 2 + 10;
  return circle(f.od, `fill="#aab2be" stroke="${C.line}" stroke-width="1.2"`)
    + circle(f.rf, `fill="#cfd5dd" stroke="#566173" stroke-width="1"`)
    + circle(f.pcd, `fill="none" stroke="#11141b" stroke-width="1.1" stroke-dasharray="9 4 2 4"`)
    + holes
    + (f.bore ? circle(f.bore, `fill="${C.bg}" stroke="${C.line}" stroke-width="1"`) : '')
    + line(cx - arm, cy, cx + arm, cy, { dash: AXIS }) + line(cx, cy - arm, cx, cy + arm, { dash: AXIS });
}

// The full drawing of one flange. Buyers' words (OD, PCD) with the letters of the dimension chart (O, tf, R, W).
export function flangeDrawing({ id = 'fd', heading, sub, title, f }) {
  const mm = (v) => v.toFixed(1);
  const labels = {
    t: [mm(f.t), 'thickness', '(tf)'], hub: [String(f.hub), 'hub length'], rf: `raised face ${mm(f.rf)} (R)`,
    holes: `${f.n} holes, ${mm(f.hole)}`, pcd: `PCD ${mm(f.pcd)} (W)`, od: `OD ${f.od} (O)`,
  };
  const cx = W / 2;
  const s = 300 / f.od;
  const top = 92;
  const hubPx = Math.max(f.hub, f.t) * s;
  const sec = section(id, f, cx, top, s);
  const right = cx + 150;
  const left = cx - 150;
  const yRf = sec.face + 26;
  const cy = yRf + 34 + 150;
  const yPcd = cy + 150 + 30;
  const yOd = yPcd + 32;
  const ext = (x, y1, y2) => line(x, y1, x, y2, { w: 0.8 });
  const a = Math.PI / f.n; // first hole right of the vertical centre line
  const hx = cx + (f.pcd * s * Math.sin(a)) / 2;
  const hy = cy - (f.pcd * s * Math.cos(a)) / 2;
  const body = [
    text(cx, 30, heading, { size: 17, bold: true }), text(cx, 52, sub, { size: 14, fill: C.soft }),
    sec.body,
    // thickness, right of the ring
    line(right + 4, sec.back, right + 24, sec.back), line(right + 4, sec.front, right + 24, sec.front),
    dimension(right + 16, sec.back, right + 16, sec.front),
    ...labels.t.map((l, i) => text(right + 28, (sec.back + sec.front) / 2 - 10 + i * 16, l, { size: i ? 13 : 16, anchor: 'start', fill: i ? C.soft : C.dim, bold: !i })),
    // hub length, left of the ring
    f.hub ? line(cx - (f.pipe * s) / 2 - 4, top, left - 24, top) + line(left - 24, sec.front, left - 4, sec.front) + dimension(left - 16, top, left - 16, sec.front)
      + text(left - 24, top + hubPx / 2 - 3, labels.hub[0], { anchor: 'end', fill: C.dim, bold: true }) + text(left - 24, top + hubPx / 2 + 14, labels.hub[1], { size: 13, anchor: 'end', fill: C.soft }) : '',
    // raised face diameter, under the section
    ext(cx - (f.rf * s) / 2, sec.face + 3, yRf + 6), ext(cx + (f.rf * s) / 2, sec.face + 3, yRf + 6),
    dimension(cx - (f.rf * s) / 2, yRf, cx + (f.rf * s) / 2, yRf, labels.rf, { size: 14 }),
    plan(f, cx, cy, s),
    // bolt holes
    line(hx + 3, hy - 3, cx + 118, cy - 150, { stroke: C.bolt, w: 1.4 }), text(W - 14, cy - 158, labels.holes, { size: 15, anchor: 'end', fill: C.bolt, bold: true }),
    // bolt circle and outside diameter
    ext(cx - (f.pcd * s) / 2, cy, yPcd + 6), ext(cx + (f.pcd * s) / 2, cy, yPcd + 6),
    dimension(cx - (f.pcd * s) / 2, yPcd, cx + (f.pcd * s) / 2, yPcd, labels.pcd),
    ext(left, cy, yOd + 6), ext(right, cy, yOd + 6),
    dimension(left, yOd, right, yOd, labels.od),
  ].join('');
  return svg(id, Math.round(yOd + 26), title, body);
}
