// Renders the Markdown subset the owner-reviewed page drafts use (src/content/batch1/*.md):
// "# " "## " "### " headings, paragraphs, "- " and "1. " lists, pipe tables, **bold** and [text](link).
// All other text is HTML-escaped, so a draft can never inject markup or scripts.
const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const SAFE_HREF = /^(\/|#|mailto:|https:\/\/)/;

function inline(text) {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, href) => (SAFE_HREF.test(href) ? `<a href="${href}">${label}</a>` : m));
}

// Plain text of a Markdown line, for schema (FAQPage) fields
export const plainText = (text) => text.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1').trim();

const cells = (row) => row.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
const isTableSep = (line) => /^\|(\s*:?-+:?\s*\|)+\s*$/.test(line || '');
const LIST = { ul: /^- (.*)$/, ol: /^\d+\. (.*)$/ };

// `compact` gives tables with more than six columns the light chart style (.chart-table), so all columns fit on a desktop.
export function draftToHtml(md, { compact = false } = {}) {
  const lines = md.replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const heading = line.match(/^(#{1,3}) (.+)$/);
    if (!line.trim()) { i++; continue; }
    if (heading) {
      out.push(`<h${heading[1].length}>${inline(heading[2].trim())}</h${heading[1].length}>`);
      i++;
      continue;
    }
    if (line.startsWith('|') && isTableSep(lines[i + 1])) {
      const head = cells(line);
      const rows = [];
      for (i += 2; i < lines.length && lines[i].startsWith('|'); i++) rows.push(cells(lines[i]));
      // A wide table scrolls sideways inside its own box on a phone instead of widening the page
      const dense = compact && head.length > 6;
      const first = dense ? ['<th scope="row">', '</th>'] : ['<td>', '</td>'];
      out.push(`<div class="table-responsive${dense ? ' chart-table' : ''}" tabindex="0"><table class="tech-table">`
        + `<thead><tr>${head.map((h) => `<th scope="col">${inline(h)}</th>`).join('')}</tr></thead>`
        + `<tbody>${rows.map((r) => `<tr>${r.map((c, k) => (k ? `<td>${inline(c)}</td>` : first.join(inline(c)))).join('')}</tr>`).join('')}</tbody>`
        + '</table></div>');
      continue;
    }
    const listType = Object.keys(LIST).find((t) => LIST[t].test(line));
    if (listType) {
      const items = [];
      for (; i < lines.length && LIST[listType].test(lines[i]); i++) items.push(`<li>${inline(lines[i].match(LIST[listType])[1])}</li>`);
      out.push(`<${listType}>${items.join('')}</${listType}>`);
      continue;
    }
    const para = [line.trim()];
    for (i++; i < lines.length && lines[i].trim() && !/^(#{1,3} |\||- |\d+\. )/.test(lines[i]); i++) para.push(lines[i].trim());
    out.push(`<p>${inline(para.join(' '))}</p>`);
  }
  return out.join('\n');
}

// The "## Frequently Asked Questions" section: each "### question" with the paragraph under it
export function draftFaqs(md) {
  const section = md.replace(/\r\n?/g, '\n').split(/^## /m).find((s) => s.startsWith('Frequently Asked Questions\n'));
  if (!section) return [];
  return section.split(/^### /m).slice(1).map((block) => {
    const [q, ...rest] = block.split('\n');
    return { q: plainText(q), a: plainText(rest.filter((l) => l.trim()).join(' ')) };
  });
}

export const draftH1 = (md) => plainText((md.match(/^# (.+)$/m) || [])[1] || '');
