import { test } from 'node:test';
import assert from 'node:assert/strict';
import { htmlToMarkdown } from './htmlToMarkdown.js';

const SITE = 'https://steelmanufacturer.in';
const md = (html) => htmlToMarkdown(html, SITE).trim();

test('headings, paragraphs, bold text and links', () => {
  assert.equal(md('<h1>EP <span>Pipes</span></h1><div><p>Made in <strong>316L</strong>, see <a href="/flanges/">flanges</a> &amp; more.</p></div>'),
    `# EP Pipes\n\nMade in **316L**, see [flanges](${SITE}/flanges/) & more.`);
});

test('a table with a heading row keeps rows, columns and caption', () => {
  assert.equal(md('<table><caption>Marks</caption><thead><tr><th>Mark</th><th>Made from</th></tr></thead><tbody><tr><td>WP304-S</td><td>Seamless | no weld</td></tr></tbody></table>'),
    '**Marks**\n\n| Mark | Made from |\n| --- | --- |\n| WP304-S | Seamless \\| no weld |');
});

test('a two-column table without headings becomes a list of label and value', () => {
  assert.equal(md('<table><tbody><tr><td>Bevel</td><td>37.5°</td></tr><tr><td>Grade:</td><td>304L</td></tr></tbody></table>'), '- **Bevel:** 37.5°\n- **Grade:** 304L');
});

test('a wide table without headings gets an empty heading row', () => {
  assert.equal(md('<table><tbody><tr><td>1</td><td>2</td><td>3</td></tr></tbody></table>'), '|  |  |  |\n| --- | --- | --- |\n| 1 | 2 | 3 |');
});

test('lists, also nested and numbered', () => {
  assert.equal(md('<ul><li>One</li><li>Two<ul><li>Two a</li></ul></li></ul><ol><li>First</li><li><p>Second</p></li></ol>'), '- One\n- Two\n  - Two a\n\n1. First\n2. Second');
});

test('questions in accordion buttons stay, other buttons, forms, menus and icons go', () => {
  assert.equal(md('<nav><a href="/">Home</a></nav><button>Enquire Now</button><div><button><span>Is it traceable?</span><svg><path d="M0"/></svg></button><div><p>Yes.</p></div></div><form><label>Name</label><input name="n"></form>'),
    '### Is it traceable?\n\nYes.');
});

test('chips and values that stand side by side do not run together', () => {
  assert.equal(md('<div><span>Water lines</span><span>Food plants</span></div>'), 'Water lines · Food plants');
  assert.equal(md('<div><strong>Grade</strong><span>316L</span></div>'), '**Grade** 316L');
  assert.equal(md('<p>Price<!-- --> <!-- -->list</p>'), 'Price list');
});

test('pictures with a description become full addresses, decorative ones are dropped', () => {
  assert.equal(md('<figure><img src="/a b.webp" alt="Tee &amp; cap"><figcaption>An example.</figcaption></figure><img src="/x.svg" alt="">'), `![Tee & cap](${SITE}/a%20b.webp)\n\n*An example.*`);
});

test('a card inside a link stays one link', () => {
  assert.equal(md('<a href="/x/"><div><h3>Hex Bushing</h3><p>Class 3000</p></div></a>'), `[Hex Bushing · Class 3000](${SITE}/x/)`);
});

test('signs that Markdown would swallow are kept', () => {
  assert.equal(md('<p>Ra &lt;0.4 µm, 2 * 3 and a &lt;tag&gt;</p>'), 'Ra <0.4 µm, 2 \\* 3 and a \\<tag>');
  assert.equal(md('<pre>SS 316L\n2" x 1 pc</pre>'), '```\nSS 316L\n2" x 1 pc\n```');
});
