const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');

class Element {
  constructor() { this.children = []; this.dataset = {}; this.listeners = {}; this.value = ''; this.attributes = {}; this.classList = {add() {}, remove() {}}; }
  append(...items) { this.children.push(...items); }
  replaceChildren(...items) { this.children = items; }
  setAttribute(key, value) { this.attributes[key] = value; }
  addEventListener(name, callback) { this.listeners[name] = callback; }
}

test('search and category filters update visible project cards', () => {
  const grid = new Element(), search = new Element(), count = new Element();
  const filters = ['All', 'Banking', 'Platforms', 'Industry'].map(value => { const el = new Element(); el.dataset.filter = value; return el; });
  const document = {querySelector: selector => ({'#project-grid': grid, '#project-search': search, '#result-count': count})[selector], querySelectorAll: () => filters, createElement: () => new Element()};
  const context = vm.createContext({document});
  vm.runInContext(fs.readFileSync('projects.js', 'utf8'), context);
  vm.runInContext(fs.readFileSync('app.js', 'utf8'), context);
  assert.equal(grid.children.length, 15);
  filters[1].listeners.click();
  assert.equal(grid.children.length, 6);
  search.value = 'credit'; search.listeners.input();
  assert.equal(grid.children.length, 1);
  assert.equal(count.textContent, '1 project to explore');
  search.value = 'nothing-matches'; search.listeners.input();
  assert.equal(count.textContent, '0 projects to explore');
  assert.match(grid.children[0].textContent, /No projects match/);
});
