import test from 'node:test';
import assert from 'node:assert/strict';
import { addBase, stripBase } from './router';

test('addBase puts a site path inside the folder it is served from', () => {
  assert.equal(addBase('/services', '/nitinlohan/'), '/nitinlohan/services');
  assert.equal(addBase('/', '/nitinlohan/'), '/nitinlohan/');
  assert.equal(addBase('/contact?service=editing#quote', '/nitinlohan/'), '/nitinlohan/contact?service=editing#quote');
  assert.equal(addBase('/services', '/'), '/services');
  assert.equal(addBase('/', '/'), '/');
});

test('stripBase removes only that folder, and only as a whole segment', () => {
  assert.equal(stripBase('/nitinlohan/services', '/nitinlohan/'), '/services');
  assert.equal(stripBase('/nitinlohan/', '/nitinlohan/'), '/');
  assert.equal(stripBase('/nitinlohan', '/nitinlohan/'), '/');
  assert.equal(stripBase('/nitinlohan-old/services', '/nitinlohan/'), '/nitinlohan-old/services');
  assert.equal(stripBase('/services', '/'), '/services');
});
