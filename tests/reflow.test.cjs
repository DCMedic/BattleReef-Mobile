const { test } = require('node:test');
const assert = require('node:assert/strict');
const { cardLayout, textColumn } = require('../src/components/app/reflow.ts');

test('repeated text size transitions restore constrained columns without retaining stacked widths', () => {
  for (const width of [390, 768, 844, 1024, 1440]) {
    const layouts = [1, 3.12, 1, 3.12, 1].map(scale => cardLayout(width, scale));
    assert.deepEqual(layouts.map(x => x.stack), [false,true,false,true,false]);
    assert.deepEqual(layouts.map(x => textColumn(x.stack).flexBasis), [0,'auto',0,'auto',0]);
    assert.deepEqual(layouts.map(x => textColumn(x.stack).width), ['auto','100%','auto','100%','auto']);
    assert.deepEqual(layouts[0], layouts[4]);
  }
});

test('split view, tablets and enlarged labels use available text width', () => {
  assert.equal(cardLayout(320, 1).stack, true);
  assert.equal(cardLayout(359, 1).verticalTotals, true);
  assert.equal(cardLayout(360, 1).verticalTotals, false);
  assert.equal(cardLayout(759, 1).pair, false);
  assert.equal(cardLayout(760, 1).pair, true);
  assert.equal(cardLayout(768, 1.2).pair, false);
  assert.equal(cardLayout(1024, 1.2).pair, true);
  assert.equal(cardLayout(1440, 3.12).pair, false);
});
