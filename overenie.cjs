// Spustenie: node overenie.cjs. Rozhranie stránky je pre tento test simulované.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
const url = read('zalozka.txt').trim();
const source = decodeURIComponent(url.slice('javascript:'.length));
assert.equal(source, read('kontrola.js'));
assert.ok(read('index.html').includes('href="' + url + '"'));

const inputs = [];
const buttons = [];
const nodes = new Map();
function element(tag) {
  const node = {
    style: {}, setAttribute() {}, append() {}, remove() {}, contains() { return false; },
    attachShadow() { return element('shadow'); },
    querySelector(selector) {
      if (!nodes.has(selector)) nodes.set(selector, element(selector));
      return nodes.get(selector);
    }
  };
  if (tag === 'footer') node.lastChild = {};
  if (tag === 'input') inputs.push(node);
  if (tag === 'button') buttons.push(node);
  return node;
}
const selection = {toString: () => '80 €'};
const document = {
  documentElement: element('html'), getElementById: () => null,
  createElement: element, addEventListener() {}, removeEventListener() {}
};
vm.runInNewContext(source, {document, window: {getSelection: () => selection}});
buttons[0].onclick();
assert.equal(inputs[0].value, '80 €');
const cases = [
  ['80 €', '60 €', '−25 %', 'Zľava sedí'],
  ['100 €', '85 €', '−20 %', 'Nesúlad'],
  ['30', '20', '33 %', 'Sedí po zaokrúhlení percenta'],
  ['1 299,90 Kč', '1 039,92 Kč', '20', 'Zľava sedí'],
  ['19.99', '0', '100', 'Zľava sedí'],
  ['80', '80', '0', 'Zľava sedí'],
  ['0', '0', '0', 'Pôvodná cena musí'],
  ['80', '60', '105', 'Pôvodná cena musí'],
  ['80 € 60 €', '60', '25', 'Označ iba jednu hodnotu'],
  ['100', '110', '10', 'Nesúlad']
];
for (const [before, after, rate, verdict] of cases) {
  [before, after, rate].forEach((value, i) => { inputs[i].value = value; });
  nodes.get('form').onsubmit({preventDefault() {}});
  const result = nodes.get('output').textContent;
  assert.ok(result.startsWith(verdict), result);
  console.log(before, after, rate, '→', result.split('\n')[0]);
}
