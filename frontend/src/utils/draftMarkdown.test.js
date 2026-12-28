import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { draftToHtml, draftFaqs, draftH1 } from './draftMarkdown.js';
import { BATCH1_PAGES } from '../data/batch1Pages.js';

const read = (name) => readFileSync(new URL(`../content/batch1/${name}`, import.meta.url), 'utf-8');

test('escapes HTML and refuses unsafe links', () => {
  const html = draftToHtml('A <script>x</script> & [bad](javascript:alert(1)) [ok](/contact-us/) **b**');
  assert.equal(html, '<p>A &lt;script&gt;x&lt;/script&gt; &amp; [bad](javascript:alert(1)) <a href="/contact-us/">ok</a> <strong>b</strong></p>');
});

test('renders headings, lists and a wrapped table', () => {
  const html = draftToHtml('# T\n\nOne\ntwo\n\n- a\n- [b](mailto:x@y.in)\n\n1. c\n2. d\n\n| H1 | H2 |\n| --- | --- |\n| 1 | **2** |\n');
  assert.equal(html, [
    '<h1>T</h1>', '<p>One two</p>', '<ul><li>a</li><li><a href="mailto:x@y.in">b</a></li></ul>', '<ol><li>c</li><li>d</li></ol>',
    '<div class="table-responsive" tabindex="0"><table class="tech-table"><thead><tr><th scope="col">H1</th><th scope="col">H2</th></tr></thead><tbody><tr><td>1</td><td><strong>2</strong></td></tr></tbody></table></div>',
  ].join('\n'));
  assert.equal(draftToHtml('| not a table'), '<p>| not a table</p>');
});

test('reads the FAQ section as plain question and answer pairs', () => {
  const md = '## Intro\nx\n\n## Frequently Asked Questions\n\n### Is it **so**?\nYes, see [this](/a/).\n\n### Two?\nNo.\n\n## Request a Quote\nz\n';
  assert.deepEqual(draftFaqs(md), [{ q: 'Is it so?', a: 'Yes, see this.' }, { q: 'Two?', a: 'No.' }]);
});

// Every page matches the reviewed manifest: title, description, H1, table and FAQ counts, and no phone or comments
const manifest = Object.fromEntries(read('MANIFEST.md').split('\n')
  .filter((l) => /^\| [a-z0-9-]+\.md \|/.test(l))
  .map((l) => l.split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, '|')))
  .map(([, file, url, title, description, h1, tables, faqs]) => [url, { file: file.replace(/\.md$/, ''), title, description, h1, tables: parseInt(tables, 10), faqs: Number(faqs) }]));

test('all 7 Batch 1 pages match the manifest', () => {
  assert.deepEqual(Object.keys(BATCH1_PAGES).sort(), Object.keys(manifest).sort());
  for (const [url, page] of Object.entries(BATCH1_PAGES)) {
    const m = manifest[url];
    const md = read(`${page.file}.md`);
    const html = draftToHtml(md);
    assert.equal(page.file, m.file, url);
    assert.equal(page.title, m.title, url);
    assert.equal(page.description, m.description, url);
    assert.equal(draftH1(md), m.h1, url);
    assert.equal(html.match(/<h1>/g).length, 1, url);
    assert.equal(html.match(/<table/g).length, m.tables, url);
    assert.equal(html.match(/<div class="table-responsive" tabindex="0"><table/g).length, m.tables, url);
    assert.equal(draftFaqs(md).length, m.faqs, url);
    assert.ok(draftFaqs(md).every((f) => f.q.endsWith('?') && f.a), url);
    assert.doesNotMatch(md + html, /<!--|tel:|wa\.me|82913|8291366340/, url);
  }
});
