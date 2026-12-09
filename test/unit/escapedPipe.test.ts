import * as assert from 'assert';

import { unescapePipe } from '../../src/core/parser/escapedPipe';

suite('escapedPipe (logic paths)', () => {
  test('no separator: target and fragment are returned untouched', () => {
    const r = unescapePipe('b\\', undefined, false);
    assert.strictEqual(r.target, 'b\\');
    assert.strictEqual(r.pipe, undefined);
  });
  test('plain pipe: nothing stripped, separator is |', () => {
    const r = unescapePipe('b', 'H', true);
    assert.strictEqual(r.target, 'b');
    assert.strictEqual(r.fragment, 'H');
    assert.strictEqual(r.pipe, '|');
  });
  test('escaped pipe after the target strips the backslash from the target', () => {
    const r = unescapePipe('b\\', undefined, true);
    assert.strictEqual(r.target, 'b');
    assert.strictEqual(r.pipe, '\\|');
  });
  test('escaped pipe after a fragment strips the backslash from the fragment only', () => {
    const r = unescapePipe('dir\\b', 'Heading\\', true);
    assert.strictEqual(r.target, 'dir\\b');
    assert.strictEqual(r.fragment, 'Heading');
    assert.strictEqual(r.pipe, '\\|');
  });
  test('only one backslash belongs to the escape', () => {
    assert.strictEqual(unescapePipe('b\\\\', undefined, true).target, 'b\\');
  });
});
