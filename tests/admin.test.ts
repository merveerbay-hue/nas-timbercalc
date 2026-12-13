import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createSessionToken, safeEqual, verifySessionToken } from '../src/lib/admin/session.ts';
import { bodyToText, textToBody, textToLines, textToList } from '../src/lib/admin/markup.ts';
import { imageSize } from '../src/lib/admin/image-size.ts';
import type { ArticleBlock } from '../src/lib/types.ts';

const SECRET = 'x'.repeat(40);

test('admin session tokens verify only for the right user, secret and time', async () => {
  const now = Date.UTC(2026, 11, 13);
  const token = await createSessionToken('editor', SECRET, now);
  assert.equal(await verifySessionToken(token, 'editor', SECRET, now + 1000), true);
  assert.equal(await verifySessionToken(token, 'other', SECRET, now + 1000), false);
  assert.equal(await verifySessionToken(token, 'editor', 'y'.repeat(40), now + 1000), false);
  assert.equal(await verifySessionToken(token, 'editor', SECRET, now + 9 * 3600_000), false, 'expired after 8 h');
  const [exp, sig] = token.split('.');
  assert.equal(await verifySessionToken(`${Number(exp) + 999999}.${sig}`, 'editor', SECRET, now), false, 'expiry is signed');
  assert.equal(await verifySessionToken(undefined, 'editor', SECRET, now), false);
});

test('safeEqual compares exactly', () => {
  assert.equal(safeEqual('abc', 'abc'), true);
  assert.equal(safeEqual('abc', 'abd'), false);
  assert.equal(safeEqual('abc', 'abcd'), false);
});

test('article body round-trips through the plain-text format and keeps images', () => {
  const img: ArticleBlock = { type: 'image', media: { kind: 'placeholder', shotId: 'JRN-ANA-02', tone: 'stone', aspect: '16/9', brief: 'b' }, caption: 'c' };
  const blocks: ArticleBlock[] = [{ type: 'p', text: 'One.' }, { type: 'h2', text: 'Head' }, { type: 'quote', text: 'Q' }, img, { type: 'p', text: 'Two.' }];
  const text = bodyToText(blocks);
  assert.deepEqual(textToBody(text, blocks), blocks);
  assert.deepEqual(textToBody('A\nwrapped line.\n\n[image: UNKNOWN]\n\nB', blocks), [{ type: 'p', text: 'A wrapped line.' }, { type: 'p', text: 'B' }]);
});

test('lists and lines parse from textareas', () => {
  assert.deepEqual(textToList('First para\ncontinues.\r\n\r\n\nSecond.'), ['First para continues.', 'Second.']);
  assert.deepEqual(textToLines(' a \n\n b\r\n'), ['a', 'b']);
});

test('imageSize reads PNG headers and rejects other bytes', () => {
  const png = new Uint8Array(32);
  png.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  new DataView(png.buffer).setUint32(16, 1536);
  new DataView(png.buffer).setUint32(20, 1024);
  assert.deepEqual(imageSize(png), { width: 1536, height: 1024, type: 'png' });
  assert.equal(imageSize(new TextEncoder().encode('<svg onload=alert(1)>')), null);
});
