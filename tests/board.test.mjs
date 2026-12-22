import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { NOTICES, TOOLS, DEVICES } from '../assets/projects.js';
import { esc, renderNotice, renderNotices, renderTools, deviceBadge } from '../assets/board.js';

test('every notice names a known device and an https link', () => {
  for (const n of NOTICES) {
    assert.ok(DEVICES[n.device], `${n.id}: device ${n.device}`);
    assert.match(n.url, /^https:\/\//, n.id);
    assert.ok(existsSync(new URL(`../${n.shot}`, import.meta.url)), `${n.id}: screenshot ${n.shot}`);
  }
  for (const t of TOOLS) assert.match(t.url, /^https:\/\//, t.name);
});

test('notice ids are unique', () => {
  const ids = NOTICES.map((n) => n.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('esc escapes markup characters', () => {
  assert.equal(esc(`<a href="x">'&'</a>`), '&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;');
});

test('a notice shows name, device label and link', () => {
  const html = renderNotice(NOTICES[0], 0, DEVICES);
  assert.ok(html.includes(NOTICES[0].name));
  assert.ok(html.includes(DEVICES[NOTICES[0].device].label));
  assert.ok(html.includes(`href="${NOTICES[0].url}"`));
  assert.ok(html.includes(`src="${NOTICES[0].shot}"`));
});

test('an unknown device fails loudly', () => {
  assert.throws(() => deviceBadge('toaster', DEVICES), /Unknown device/);
});

test('render lists produce one item per entry', () => {
  assert.equal(renderNotices(NOTICES, DEVICES).match(/<li>/g).length, NOTICES.length);
  assert.equal(renderTools(TOOLS).match(/<li>/g).length, TOOLS.length);
});
