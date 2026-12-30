// Turns the HTML of one of our prerendered pages into Markdown for AI agents (see prerender.js).
// It reads our own markup only: well-formed HTML from React and from the blog data.

const VOID = new Set(['area', 'br', 'col', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
// Page furniture and form controls: nothing an agent can read or use as text
const SKIP = new Set(['script', 'style', 'svg', 'noscript', 'iframe', 'video', 'audio', 'nav', 'form', 'select', 'textarea', 'label', 'input', 'template']);
const BLOCK = new Set(['address', 'article', 'aside', 'blockquote', 'details', 'div', 'dl', 'dd', 'dt', 'figcaption', 'figure', 'footer', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hr', 'li', 'main', 'ol', 'p', 'pre', 'section', 'summary', 'table', 'ul']);

const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', times: '×', deg: '°', micro: 'µ', le: '≤', ge: '≥', plusmn: '±', middot: '·', bull: '•', rarr: '→', larr: '←', frac12: '½', frac14: '¼', frac34: '¾', sup2: '²', sup3: '³', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', hellip: '…', Oslash: 'Ø', oslash: 'ø', copy: '©', reg: '®', trade: '™', rupee: '₹' };
const decode = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]*);/gi, (all, code) => {
  if (code[0] === '#') return String.fromCodePoint(/^#x/i.test(code) ? parseInt(code.slice(2), 16) : Number(code.slice(1)));
  return NAMED[code] ?? all;
});

function parse(html) {
  const root = { tag: 'root', attrs: '', children: [] };
  const open = [root];
  const token = /<!--[\s\S]*?-->|<(\/?)([a-z][a-z0-9-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>|[^<]+|</gi;
  for (const [all, close, name, attrs] of html.matchAll(token)) {
    const parent = open[open.length - 1];
    if (!name) {
      if (!all.startsWith('<!--')) parent.children.push(decode(all));
      continue;
    }
    const tag = name.toLowerCase();
    if (close) {
      const at = open.map((n) => n.tag).lastIndexOf(tag);
      if (at > 0) open.length = at;
      continue;
    }
    const node = { tag, attrs, children: [] };
    parent.children.push(node);
    if (!VOID.has(tag) && !attrs.endsWith('/')) open.push(node);
  }
  return root;
}

const attr = (node, name) => decode((node.attrs.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`, 'i')) || [])[1] || '');
const textOf = (node) => (typeof node === 'string' ? node : SKIP.has(node.tag) ? '' : node.children.map(textOf).join(' '));
const squeeze = (s) => s.replace(/\s+/g, ' ').trim();
const isQuestion = (node) => node.tag === 'button' && /\?\s*$/.test(squeeze(textOf(node)));
const isBlock = (node) => typeof node !== 'string' && (BLOCK.has(node.tag) || isQuestion(node) || (!SKIP.has(node.tag) && node.tag !== 'a' && node.children.some(isBlock)));

// Only the characters that would change the meaning when the Markdown is rendered
const escapeText = (s) => s.replace(/\\/g, '\\\\').replace(/\*/g, '\\*').replace(/<(?=[a-z/!?])/gi, '\\<');

export function htmlToMarkdown(html, baseUrl = '') {
  const absolute = (href) => (/^\/(?!\/)/.test(href) ? baseUrl + href : href);
  const wrap = (mark, s) => s.replace(/^(\s*)([\s\S]*?)(\s*)$/, (all, before, inner, after) => (inner ? `${before}${mark}${inner}${mark}${after}` : all));

  const inline = (nodes) => {
    let out = '';
    let previous = null;
    for (const node of nodes) {
      const piece = inlineNode(node);
      if (!piece) continue;
      // Two elements side by side with no space in the HTML (chips, label and value) are apart on screen
      if (previous && typeof node !== 'string' && typeof previous !== 'string' && /\S$/.test(out) && /^\S/.test(piece)) {
        out += BLOCK.has(node.tag) || BLOCK.has(previous.tag) || (node.tag === previous.tag && ['span', 'a'].includes(node.tag)) ? ' · ' : ' ';
      }
      out += piece;
      previous = node;
    }
    return out.replace(/[ \t\r\n]*\n[ \t\r\n]*/g, (gap) => (gap.includes('\n') ? '\n' : ' '));
  };

  function inlineNode(node) {
    if (typeof node === 'string') return escapeText(node.replace(/\s+/g, ' '));
    if (SKIP.has(node.tag) || (node.tag === 'button' && !isQuestion(node))) return '';
    if (node.tag === 'br') return '\n';
    if (node.tag === 'img') {
      const alt = squeeze(attr(node, 'alt'));
      const src = attr(node, 'src');
      return alt && src && !src.startsWith('data:') ? `![${alt.replace(/[[\]]/g, '')}](${encodeURI(decodeURI(absolute(src)))})` : '';
    }
    const inner = inline(node.children);
    if (node.tag === 'a') {
      const href = attr(node, 'href');
      const label = squeeze(node.children.some((n) => n.tag === 'img') ? textOf(node) || attr(node.children.find((n) => n.tag === 'img'), 'alt') : inner.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\*\*/g, ''));
      return !label ? '' : !href || /^(#|tel:|javascript:)/.test(href) ? label : `[${label}](${absolute(href)})`;
    }
    if (node.tag === 'strong' || node.tag === 'b') return wrap('**', inner);
    if (node.tag === 'em' || node.tag === 'i') return wrap('*', inner);
    if (node.tag === 'code' && inner.trim()) return `\`${squeeze(textOf(node))}\``;
    return inner;
  }

  const paragraph = (nodes) => inline(nodes).split('\n').map((line) => line.replace(/ +/g, ' ').trim()).filter(Boolean).join('  \n');
  const indent = (s, pad) => s.replace(/\n(?=[^\n])/g, `\n${pad}`);

  function table(node) {
    const rows = [];
    const caption = node.children.find((n) => n.tag === 'caption');
    const collect = (n, inHead) => n.children.forEach((child) => {
      if (typeof child === 'string') return;
      if (child.tag === 'tr') {
        const cells = child.children.filter((c) => c.tag === 'td' || c.tag === 'th');
        rows.push({ head: inHead || (cells.length > 1 && cells.every((c) => c.tag === 'th')), cells: cells.map((c) => squeeze(paragraph(c.children.some(isBlock) ? [{ tag: 'span', attrs: '', children: c.children }] : c.children)).replace(/\|/g, '\\|')) });
      } else if (child.tag !== 'caption') collect(child, inHead || child.tag === 'thead');
    });
    collect(node, false);
    const width = Math.max(0, ...rows.map((r) => r.cells.length));
    if (!width) return [];
    const out = caption ? [`**${squeeze(textOf(caption))}**`] : [];
    // Two columns without a heading row are label and value: a list reads better than an empty table head
    if (!rows[0].head && width === 2) {
      out.push(rows.map((r) => (r.cells.length === 2 ? `- **${r.cells[0].replace(/\*\*/g, '').replace(/:$/, '')}:** ${r.cells[1]}` : `- ${r.cells[0]}`)).join('\n'));
      return out;
    }
    const line = (cells) => `| ${Array.from({ length: width }, (_, i) => cells[i] ?? '').join(' | ')} |`;
    const head = rows[0].head ? rows.shift() : { cells: [] };
    out.push([line(head.cells), `|${' --- |'.repeat(width)}`, ...rows.map((r) => line(r.cells))].join('\n'));
    return out;
  }

  function list(node, level = 0) {
    let number = Number(attr(node, 'start')) || 1;
    return node.children.filter((n) => n.tag === 'li').map((item) => {
      const mark = node.tag === 'ol' ? `${number++}. ` : '- ';
      const body = blocks(item.children, level + 1);
      return body.length ? mark + indent(body.join('\n'), ' '.repeat(mark.length)) : '';
    }).filter(Boolean).join('\n');
  }

  function blockOf(node, level) {
    const { tag, children } = node;
    if (/^h[1-6]$/.test(tag)) {
      const title = squeeze(inline(children)).replace(/\*\*/g, '');
      return title ? [`${'#'.repeat(Number(tag[1]))} ${title}`] : [];
    }
    if (tag === 'button') return [`### ${squeeze(textOf(node))}`];
    if (tag === 'summary') return [`**${squeeze(textOf(node))}**`];
    if (tag === 'hr') return ['---'];
    if (tag === 'pre') return [`\`\`\`\n${children.map(function raw(n) { return typeof n === 'string' ? n : n.children.map(raw).join(''); }).join('').trim()}\n\`\`\``];
    if (tag === 'table') return table(node);
    if (tag === 'ul' || tag === 'ol') return [list(node, level)].filter(Boolean);
    if (tag === 'blockquote') return [blocks(children, level).join('\n\n').replace(/^/gm, '> ')];
    if (tag === 'figcaption') { const s = squeeze(paragraph(children)); return s ? [`*${s.replace(/\*/g, '')}*`] : []; }
    if (tag === 'dl') {
      const out = [];
      (function walk(nodes) {
        nodes.forEach((n) => {
          if (n.tag === 'dt') out.push(`- **${squeeze(textOf(n))}:**`);
          else if (n.tag === 'dd') out[out.length - 1] = `${out[out.length - 1] || '-'} ${squeeze(paragraph(n.children))}`;
          else if (n.children) walk(n.children);
        });
      })(children);
      return out.length ? [out.join('\n')] : [];
    }
    return blocks(children, level);
  }

  function blocks(nodes, level = 0) {
    const out = [];
    let run = [];
    const flush = () => { const s = paragraph(run); if (s) out.push(s); run = []; };
    nodes.forEach((node) => {
      if (isBlock(node)) { flush(); out.push(...blockOf(node, level)); } else run.push(node);
    });
    flush();
    return out;
  }

  return `${blocks(parse(html).children).join('\n\n')}\n`;
}
