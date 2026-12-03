import assert from 'node:assert/strict';
import { TECH, OS, STATUS, calc, normalizeDemoState, nextDemoState, tourAnnouncement, renderDemo, filteredOrders, bindDemo } from '../assets/demo.js';

const sum = (rows, key) => rows.reduce((total, row) => total + row[key], 0);
assert.deepEqual(calc(), { rev: 352000, v: 140800, f: 192000, mc: .6, pe: 320000, result: 19200, gap: 32000, cov: 110, cost: 332800 });
assert.equal(OS.length, 20);
assert.equal(new Set(OS.map(order => order.id)).size, 20);
assert.equal(OS.filter(order => order.status !== 'Faturada').length, 12);
assert.equal(filteredOrders({ status: 'Em aberto' }).length, 12);
assert.equal(filteredOrders({ status: 'Faturada' }).length, 8);
assert.equal(sum(OS, 'balance'), 129200);
for (const tech of TECH) assert.equal(sum(OS.filter(order => order.tech === tech.name), 'billed'), tech.hist[5] * 1000);
for (const order of OS) assert.equal(order.balance, order.approved - order.billed);
const tailandia = calc(TECH.filter(tech => tech.unit === 'Tailândia'));
assert.deepEqual([tailandia.rev, tailandia.pe, tailandia.result], [132000, 140000, -4800]);
const rui = calc(TECH.filter(tech => tech.name === 'Rui Alves'));
assert.deepEqual([rui.rev, rui.pe, rui.result], [50000, 70000, -12000]);
assert.equal(sum(filteredOrders({ tech: 'Rui Alves', status: 'Em aberto' }), 'balance'), 27200);
const order = OS.find(item => item.id === 'OS-260131');
assert.deepEqual([order.approved, order.billed, order.balance], [12000, 800, 11200]);

for (const view of ['exec', 'filial', 'team', 'orders']) {
  for (const unit of ['Todas', 'Matriz', 'Tailândia']) {
    for (const tech of ['Todos', ...TECH.map(item => item.name)]) {
      for (const status of ['Todos', 'Em aberto', ...STATUS]) {
        const state = normalizeDemoState({ view, unit, tech, status });
        assert.deepEqual(normalizeDemoState(state), state);
        assert.doesNotMatch(renderDemo(state), /NaN|undefined|Infinity/);
        assert.ok(filteredOrders(state).every(item => (state.unit === 'Todas' || item.unit === state.unit) && (state.tech === 'Todos' || item.tech === state.tech)));
      }
    }
  }
}
assert.equal(normalizeDemoState({ unit: 'Matriz', tech: 'Rui Alves' }).tech, 'Todos');
assert.equal(normalizeDemoState({ view: 'orders', unit: 'Matriz', id: order.id }).id, '');
assert.equal(normalizeDemoState({ view: '__proto__', status: 'inválido' }).view, 'exec');
assert.equal(normalizeDemoState({ view: 'orders', q: 'x'.repeat(100) }).q.length, 80);
assert.equal(filteredOrders({ q: '  os-260131  ' }).length, 1);
assert.equal(filteredOrders({ q: 'inexistente' }).length, 0);
const attack = '<img src=x onerror="alert(1)">';
const escaped = renderDemo({ view: 'orders', q: attack });
assert.ok(escaped.includes('&lt;img src=x onerror=&quot;alert(1)&quot;&gt;'));
assert.ok(!escaped.includes(attack));
const tourStates = [{}, { view: 'filial', unit: 'Tailândia' }, { view: 'team', unit: 'Tailândia', tech: 'Rui Alves' }, { view: 'orders', unit: 'Tailândia', tech: 'Rui Alves', status: 'Em aberto', id: order.id }];
tourStates.forEach((state, index) => assert.equal(normalizeDemoState({ ...state, tour: String(index + 1) }).tour, String(index + 1)));
const lastStep = { ...tourStates[3], tour: '4' };
for (const patch of [{ id: 'OS-260132' }, { view: 'exec' }, { q: '260131' }]) assert.equal(normalizeDemoState({ ...lastStep, ...patch }).tour, '');
assert.ok(!renderDemo({ ...lastStep, id: 'OS-260132' }).includes('class="demo-tour"'));

// Guide text must always describe the visible slice: any state carrying a step equals that step's slice.
for (const view of ['exec', 'filial', 'team', 'orders']) for (const unit of ['Todas', 'Matriz', 'Tailândia']) for (const tech of ['Todos', ...TECH.map(item => item.name)]) for (const status of ['Todos', 'Em aberto', ...STATUS]) for (const tour of ['1', '2', '3', '4', 'fim']) {
  const state = normalizeDemoState({ view, unit, tech, status, tour, id: view === 'orders' ? order.id : '' });
  if (!state.tour) continue;
  const expected = tourStates[state.tour === 'fim' ? 3 : Number(state.tour) - 1];
  assert.deepEqual([state.view, state.unit, state.tech, state.status], [expected.view || 'exec', expected.unit || 'Todas', expected.tech || 'Todos', expected.status || 'Todos']);
}

// Search and status only exist in Ordens; they reset elsewhere instead of filtering invisibly.
assert.deepEqual(['status', 'q'].map(key => normalizeDemoState({ view: 'exec', status: 'Faturada', q: '999' })[key]), ['Todos', '']);
assert.ok(!renderDemo({ view: 'exec', status: 'Faturada', q: '999' }).includes('demo-reset-button'), 'No hidden filter may show Limpar');
assert.equal(nextDemoState({ view: 'orders', status: 'Faturada', q: '999' }, { view: 'team', id: '' }).status, 'Todos');
assert.equal(filteredOrders({ status: 'Faturada' }).length, 8, 'Order lists keep their own scope');
assert.ok(renderDemo({ view: 'orders', status: 'Faturada' }).includes(`data-demo-patch="${JSON.stringify({ status: 'Todos', id: '' }).replace(/"/g, '&quot;')}"`), 'A pressed status card toggles back to all statuses');
assert.ok(renderDemo({ view: 'orders', q: 'nada' }).includes('Limpar busca'), 'Empty search offers a direct recovery');

// Equivalent contextual actions keep the visit; diverging ones pause it with a coherent resume.
const step = index => normalizeDemoState({ ...tourStates[index], tour: String(index + 1) });
const branchCard = { view: 'filial', unit: 'Tailândia', tech: 'Todos', status: 'Todos', q: '', id: '' };
assert.equal(nextDemoState(step(0), branchCard).tour, '2', 'Branch card during step 1 advances like the guide button');
const ruiRow = { view: 'orders', tech: 'Rui Alves', unit: 'Tailândia', status: 'Em aberto', q: '', id: '' };
assert.deepEqual(['tour', 'id'].map(key => nextDemoState(step(2), ruiRow)[key]), ['4', ''], 'Rui row during step 3 reaches step 4 before the sheet');
assert.equal(nextDemoState(step(1), { view: 'exec', unit: 'Todas', tech: 'Todos', status: 'Todos', q: '', id: '' }).tour, '1', 'Breadcrumb back stays in the visit');
const paused = nextDemoState(step(1), { view: 'team', id: '' });
assert.deepEqual([paused.tour, paused.resume], ['', '2']);
assert.ok(renderDemo(paused).includes('Retomar etapa 2'));
assert.ok(!renderDemo(paused).includes('demo-tour-start'), 'Only one guide control at a time');
assert.equal(nextDemoState(paused, JSON.parse(renderDemo(paused).match(/data-tour-focus data-demo-patch="([^"]+)"/)[1].replace(/&quot;/g, '"'))).tour, '2', 'Resume returns to the paused step');
const exited = nextDemoState(step(1), { tour: '', resume: '' });
assert.deepEqual([exited.tour, exited.resume], ['', '']);
assert.ok(renderDemo(exited).includes('demo-tour-start'));
assert.ok(renderDemo(step(0)).includes('Etapa 1 de 4'));

// Closing the sheet is not a conclusion; concluding confirms the end and keeps the slice.
const sheet = step(3);
const closed = nextDemoState(sheet, { id: '' });
assert.deepEqual([closed.tour, closed.id], ['4', ''], 'X, Escape and backdrop keep the visit at step 4');
assert.ok(renderDemo(closed).includes('Abrir OS-260131'));
assert.ok(renderDemo(sheet).includes('demo-drawer-footer is-tour'), 'Conclusion stays in the fixed sheet footer');
const done = nextDemoState(sheet, { id: '', tour: 'fim', resume: '' });
assert.deepEqual([done.tour, done.view, done.unit, done.tech, done.status, done.id], ['fim', 'orders', 'Tailândia', 'Rui Alves', 'Em aberto', '']);
assert.ok(renderDemo(done).includes('Visita guiada concluída.'));
assert.match(tourAnnouncement(done), /concluída/);
assert.equal(nextDemoState(done, { status: 'Todos', id: '' }).tour, '', 'The conclusion notice leaves with the next action');

// Minimal DOM adapters exercise behavior without adding a browser framework.
const doc = new EventTarget();
doc.body = { style: { overflow: 'auto' }, append() {} };
globalThis.document = doc;
class Element extends EventTarget {
  constructor() { super(); this.inert = false; this.dataset = {}; }
  focus() { doc.activeElement = this; }
  matches() { return false; }
}
const skip = new Element();
doc.querySelector = selector => selector === '.skip-link' ? skip : null;
const frames = new Map();
let frameId = 0;
globalThis.requestAnimationFrame = callback => { frames.set(++frameId, callback); return frameId; };
globalThis.cancelAnimationFrame = id => frames.delete(id);
const flushFrames = () => { for (const [id, callback] of [...frames]) { frames.delete(id); callback(); } };
class Root extends Element {
  constructor() { super(); this.nodes = new Map(); }
  querySelector(selector) { return this.nodes.get(selector) || null; }
  querySelectorAll() { return []; }
  contains() { return true; }
}
function fire(target, type, properties = {}, source = target) {
  const event = new Event(type, { cancelable: true });
  Object.assign(event, properties);
  Object.defineProperty(event, 'target', { value: source });
  target.dispatchEvent(event);
  return event;
}
const root = new Root();
const patchButton = { dataset: { demoPatch: '{"view":"team"}' }, closest() { return this; }, hasAttribute: name => name === 'data-demo-patch' };
let navigations = 0;
bindDemo(root, {}, () => navigations++);
const cleanup = bindDemo(root, {}, () => navigations++);
fire(root, 'click', {}, patchButton);
assert.equal(navigations, 1, 'Remounting must not duplicate listeners');
cleanup();
fire(root, 'click', {}, patchButton);
assert.equal(navigations, 1, 'Unmounting must remove listeners');

const close = new Element(), back = new Element(), layout = new Element(), header = new Element();
header.inert = true;
const dialog = { querySelector: () => close, querySelectorAll: () => [close, back], contains: element => [close, back].includes(element) };
root.nodes = new Map([['.demo-drawer', dialog], ['.demo-layout', layout], ['.site-header', header]]);
const patches = [];
const closeDrawer = bindDemo(root, lastStep, patch => patches.push(patch));
assert.ok([layout, header, skip].every(element => element.inert));
assert.equal(doc.body.style.overflow, 'hidden');
flushFrames();
assert.equal(doc.activeElement, close);
fire(doc, 'keydown', { key: 'Tab', shiftKey: true });
assert.equal(doc.activeElement, back);
fire(doc, 'keydown', { key: 'Tab' });
assert.equal(doc.activeElement, close);
header.focus();
assert.ok(fire(doc, 'keydown', { key: 'Tab' }).defaultPrevented);
assert.equal(doc.activeElement, close, 'Tab must recover focus from outside the dialog');
fire(doc, 'keydown', { key: 'Escape' });
assert.equal(patches.length, 1);
assert.deepEqual([patches[0].id, patches[0].tour], ['', '4'], 'Escape closes the sheet without ending the visit');
closeDrawer();
assert.deepEqual([layout.inert, header.inert, skip.inert], [false, true, false]);
assert.equal(doc.body.style.overflow, 'auto');
const previousOrder = new Element();
root.nodes = new Map([[`[data-order-id="${order.id}"]`, previousOrder]]);
const closeList = bindDemo(root, { view: 'orders' }, () => {});
flushFrames();
assert.equal(doc.activeElement, previousOrder);
closeList();

let csvBlob, download;
const originalCreate = URL.createObjectURL, originalRevoke = URL.revokeObjectURL;
URL.createObjectURL = blob => { csvBlob = blob; return 'blob:check'; };
URL.revokeObjectURL = () => {};
doc.createElement = () => ({ click() { download = this.download; }, remove() {} });
const csvState = { view: 'orders', unit: 'Tailândia', tech: 'Rui Alves', status: 'Em aberto', q: 'OS-26013' };
const closeCSV = bindDemo(root, csvState, () => {});
const exportButton = { closest() { return this; }, hasAttribute: name => name === 'data-demo-export' };
fire(root, 'click', {}, exportButton);
assert.deepEqual([...new Uint8Array(await csvBlob.arrayBuffer()).slice(0, 3)], [239, 187, 191]);
const csv = await csvBlob.text();
assert.equal(csv.split('\r\n').length, filteredOrders(csvState).length + 1);
assert.ok(csv.includes('"OS-260131";"Tailândia";"Rui Alves";"Em execução";"12000,00";"800,00";"11200,00"'));
assert.equal(download, 'primaq-ordens-demonstrativas-novembro-2026.csv');
closeCSV();
URL.createObjectURL = originalCreate;
URL.revokeObjectURL = originalRevoke;

// Exercise the actual app events. Real browser history and layout remain manual checks.
const app = new Root();
Object.defineProperty(app, 'innerHTML', {
  set(html) {
    this.html = html;
    const main = new Element();
    main.id = /<main[^>]*id="([^"]+)"/.exec(html)[1];
    this.main = main;
    this.nodes = new Map([['.demo-main', main]]);
    if (html.includes('data-tour-focus')) this.nodes.set('[data-tour-focus]', new Element());
  },
});
app.querySelector = selector => selector === '#main' ? (app.main?.id === 'main' ? app.main : null) : app.nodes.get(selector) || null;
doc.querySelector = selector => selector === '#app' ? app : selector === '.skip-link' ? skip : null;
globalThis.window = new EventTarget();
globalThis.location = { hash: '#p=demo&view=orders&unit=Tail%C3%A2ndia&tech=Rui+Alves' };
globalThis.matchMedia = () => ({ matches: true });
let scrolledTo = null;
globalThis.scrollTo = ({ top }) => { scrolledTo = top; };
globalThis.scrollY = 0;
await import('../assets/app.js');
const savedHash = location.hash;
assert.ok(fire(skip, 'click').defaultPrevented);
assert.equal(location.hash, savedHash);
assert.equal(doc.activeElement, app.querySelector('#main'));
assert.equal(doc.activeElement.id, 'main');
assert.equal(doc.activeElement.tabIndex, -1);
for (const hash of ['#p=plan', '#p=home', savedHash]) {
  location.hash = hash;
  fire(window, 'hashchange');
  assert.equal(doc.activeElement, app.querySelector('#main'));
  assert.equal(doc.activeElement.tabIndex, -1);
}
assert.ok(app.html.includes('value="Rui Alves" selected'));
assert.equal(document.title, 'PRIMAQ | Ordens de serviço');
assert.match(/<a href="([^"]+)"[^>]*>Painel<\/a>/.exec(app.html)[1], /view=orders.*tech=Rui\+Alves/, 'Header Painel keeps the current slice');

// Starting the visit without changing view still scrolls to the step and focuses its next action.
location.hash = '#p=demo&view=exec';
fire(window, 'hashchange');
globalThis.scrollY = 300;
location.hash = '#p=demo&view=exec&tour=1';
fire(window, 'hashchange');
assert.equal(scrolledTo, 0);
assert.equal(doc.activeElement, app.querySelector('[data-tour-focus]'));
globalThis.scrollY = 0;
console.log('Verificação concluída: dados, 360 estados, filtros, tour, continuidade do guia, escaping, CSV, listeners, foco e rotas.');
