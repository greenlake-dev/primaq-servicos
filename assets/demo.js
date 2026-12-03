// The figures below preserve the illustrative scenario supplied with the proposal.
export const TECH = Object.freeze([
  { name: 'Ana Lima', unit: 'Matriz', fixed: 54000, hist: [84, 92, 99, 106, 111, 120], approved: [18, 12, 10], partial: 3000 },
  { name: 'Caio Rocha', unit: 'Matriz', fixed: 54000, hist: [77, 83, 80, 85, 92, 100], approved: [14, 10, 8], partial: 2000 },
  { name: 'Iara Melo', unit: 'Tailândia', fixed: 42000, hist: [58, 61, 65, 70, 75, 82], approved: [16, 11, 9], partial: 1000 },
  { name: 'Rui Alves', unit: 'Tailândia', fixed: 42000, hist: [54, 58, 62, 60, 54, 50], approved: [12, 9, 7], partial: 800 }
]);
export const STATUS = Object.freeze(['Em execução', 'Aguardando peça', 'A faturar', 'Faturada']);
const MONTH = ['Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov'];
const MACHINES = ['Trator', 'Colheitadeira', 'Pulverizador', 'Plantadeira', 'Trator'];
const JOBS = ['Revisão do sistema hidráulico', 'Substituição de rolamento', 'Calibração de sensores', 'Revisão da transmissão', 'Manutenção programada'];
export const OS = Object.freeze(TECH.flatMap((tech, i) => Array.from({ length: 5 }, (_, j) => {
  const remaining = tech.hist[5] * 1000 - tech.partial;
  const billed = j === 0 ? tech.partial : j === 3 ? Math.round(remaining * .54) : j === 4 ? remaining - Math.round(remaining * .54) : 0;
  const approved = j < 3 ? tech.approved[j] * 1000 : billed;
  return { id: `OS-${260101 + i * 10 + j}`, tech: tech.name, unit: tech.unit, status: STATUS[Math.min(j, 3)], machine: MACHINES[(i + j) % 5], job: JOBS[j], day: [12, 7, 15, 3, 4][j] + i, approved, billed, balance: j < 3 ? Math.max(0, approved - billed) : 0 };
})));

const INITIAL = { view: 'exec', unit: 'Todas', tech: 'Todos', status: 'Todos', q: '', id: '', tour: '', resume: '' };
const VIEWS = {
  exec: { name: 'Visão executiva', icon: 'dashboard' },
  filial: { name: 'Equilíbrio por filial', icon: 'building' },
  team: { name: 'Equipe técnica', icon: 'users' },
  orders: { name: 'Ordens de serviço', icon: 'clipboard' }
};
const ICONS = {
  dashboard: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  building: '<path d="M3 21h18M5 21V5l8-2v18M13 9h6v12M8 7v2m0 3v2m0 3v1m8-6v2m0 3v1"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 4v3"/>',
  clipboard: '<rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6m-6 4h6"/>',
  arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  back: '<path d="M20 12H4m6-6-6 6 6 6"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 11h18m-13 4h3m3 0h3"/>',
  play: '<path d="m9 5 11 7-11 7z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  reset: '<path d="M4 10a8 8 0 1 1 1 8M4 3v7h7"/>',
  graph: '<path d="M4 3v18h17M8 16v-5m5 5V7m5 9V4"/>',
  filter: '<path d="M4 5h16l-6 7v7l-4 2v-9z"/>'
};
const icon = name => `<svg class="demo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.arrow}</svg>`;
const esc = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const br = (value, digits = 0) => Number(value).toLocaleString('pt-BR', { minimumFractionDigits: digits, maximumFractionDigits: digits });
const cash = value => `${value < 0 ? '− ' : ''}R$ ${br(Math.abs(value))}`;
const mil = value => `${value < 0 ? '− ' : ''}R$ ${br(Math.abs(value) / 1000, Math.abs(value) % 1000 ? 1 : 0)} mil`;
const sum = (items, key) => items.reduce((total, item) => total + item[key], 0);
const patchAttr = patch => `data-demo-patch="${esc(JSON.stringify(patch))}"`;
const btn = (label, patch, className = 'demo-text-button', glyph = '') => `<button type="button" class="${className}" ${patchAttr(patch)}>${label}${glyph ? icon(glyph) : ''}</button>`;
const openOrders = items => items.filter(order => order.status !== 'Faturada');
const selectedTech = state => TECH.filter(tech => (state.unit === 'Todas' || tech.unit === state.unit) && (state.tech === 'Todos' || tech.name === state.tech));
const selectedOrders = state => OS.filter(order => selectedTech(state).some(tech => tech.name === order.tech));
export function filteredOrders(input) {
  // Search and status belong to the orders view, so the list is always read in that scope.
  const state = normalizeDemoState({ ...input, view: 'orders' });
  const query = state.q.trim().toLowerCase();
  return selectedOrders(state).filter(order => (state.status === 'Todos' || (state.status === 'Em aberto' ? order.status !== 'Faturada' : order.status === state.status)) && (!query || order.id.toLowerCase().includes(query)));
}

export function calc(techs = TECH, month = 5) {
  const safeMonth = Number.isInteger(month) && month >= 0 && month < 6 ? month : 5;
  const rev = techs.reduce((total, tech) => total + tech.hist[safeMonth] * 1000, 0);
  const v = Math.round(rev * .4);
  const f = sum(techs, 'fixed');
  const mc = rev ? 1 - v / rev : 0;
  const pe = mc > 0 ? Math.round(f / mc) : null;
  return { rev, v, f, mc, pe, result: rev - v - f, gap: pe === null ? null : rev - pe, cov: pe ? 100 * rev / pe : 0, cost: v + f };
}

export function normalizeDemoState(input = {}) {
  const state = { ...INITIAL };
  if (Object.hasOwn(VIEWS, input.view)) state.view = input.view;
  if (['Todas', 'Matriz', 'Tailândia'].includes(input.unit)) state.unit = input.unit;
  if (TECH.some(tech => tech.name === input.tech && (state.unit === 'Todas' || tech.unit === state.unit))) state.tech = input.tech;
  // Search and status only have controls in the orders view; elsewhere they reset instead of acting invisibly.
  if (state.view === 'orders') {
    if (['Todos', 'Em aberto', ...STATUS].includes(input.status)) state.status = input.status;
    if (typeof input.q === 'string') state.q = input.q.slice(0, 80);
  }
  if (['1', '2', '3', '4', 'fim'].includes(String(input.tour))) state.tour = String(input.tour);
  if (['1', '2', '3', '4'].includes(String(input.resume))) state.resume = String(input.resume);
  if (state.view === 'orders' && OS.some(order => order.id === input.id && (state.unit === 'Todas' || state.unit === order.unit) && (state.tech === 'Todos' || state.tech === order.tech))) state.id = input.id;
  // The guide text is only shown while the visible slice matches the step it describes.
  if (state.tour && (!fitsTourStep(state, state.tour === 'fim' ? 3 : Number(state.tour) - 1) || (state.tour === 'fim' && state.id))) state.tour = '';
  if (state.tour) state.resume = '';
  return state;
}

const TOUR = [
  { name: 'Consolidado', view: 'exec', unit: 'Todas', tech: 'Todos', status: 'Todos', q: '', id: '', text: 'R$ 352 mil de receita nas duas filiais.', next: 'Ver Tailândia' },
  { name: 'Tailândia', view: 'filial', unit: 'Tailândia', tech: 'Todos', status: 'Todos', q: '', id: '', text: 'Tailândia está R$ 8 mil abaixo do equilíbrio.', next: 'Ver Rui Alves' },
  { name: 'Rui Alves', view: 'team', unit: 'Tailândia', tech: 'Rui Alves', status: 'Todos', q: '', id: '', text: 'Rui Alves tem R$ 27,2 mil a faturar.', next: 'Abrir OS-260131' },
  { name: 'OS-260131', view: 'orders', unit: 'Tailândia', tech: 'Rui Alves', status: 'Em aberto', q: '', id: 'OS-260131', text: 'OS-260131: R$ 11,2 mil a faturar.', next: 'Abrir OS-260131' }
];
const TOUR_KEYS = ['view', 'unit', 'tech', 'status', 'q', 'id'];
// The last step is valid with the order sheet open or with the list behind it, so closing the sheet is not a conclusion.
function fitsTourStep(state, index) {
  return TOUR_KEYS.every(key => state[key] === TOUR[index][key] || (index === 3 && key === 'id' && state.id === ''));
}
const tourPatch = index => ({ ...Object.fromEntries(TOUR_KEYS.map(key => [key, TOUR[index][key]])), tour: String(index + 1), resume: '' });
const CONCLUDE = { id: '', tour: 'fim', resume: '' };

/**
 * Resolves a requested change against the guided visit. Patches that name `tour` are explicit guide commands.
 * Any other action keeps the step when the slice still fits, moves to the step it reproduces, or pauses the visit.
 */
export function nextDemoState(input, patch = {}) {
  const current = normalizeDemoState(input);
  const merged = { ...current, ...patch };
  if (Object.hasOwn(patch, 'tour')) return normalizeDemoState(merged);
  if (!/^[1-4]$/.test(current.tour)) return normalizeDemoState({ ...merged, tour: '' });
  const kept = normalizeDemoState({ ...merged, tour: current.tour });
  if (kept.tour) return kept;
  for (let index = 0; index < TOUR.length; index++) {
    const step = normalizeDemoState({ ...merged, tour: String(index + 1) });
    if (step.tour) return step;
  }
  return normalizeDemoState({ ...merged, tour: '', resume: current.tour });
}

export function tourAnnouncement(input) {
  const state = normalizeDemoState(input);
  if (state.tour === 'fim') return 'Visita guiada concluída. O recorte de Rui Alves continua aberto para exploração livre.';
  if (state.tour) return `Visita guiada, etapa ${state.tour} de 4: ${TOUR[Number(state.tour) - 1].name}. ${TOUR[Number(state.tour) - 1].text}`;
  if (state.resume) return `Visita guiada pausada na etapa ${state.resume} de 4. Use Retomar para voltar ao percurso.`;
  return '';
}
const signedMil = value => `${value >= 0 ? '+ ' : '− '}${mil(Math.abs(value))}`;

function tourBand(state) {
  const close = (label, patch) => `<button type="button" class="demo-tour-exit" ${patchAttr(patch)} aria-label="${label}" title="${label}">${icon('close')}</button>`;
  if (state.tour === 'fim') {
    return `<section class="demo-tour is-done" aria-labelledby="demo-tour-title" tabindex="-1" data-tour-region data-tour-focus><span class="demo-tour-badge">${icon('check')}</span><p class="demo-tour-copy"><strong id="demo-tour-title">Visita guiada concluída.</strong> Este recorte segue aberto para exploração livre.</p><div class="demo-tour-actions">${btn('Ver consolidado', { view: 'exec', unit: 'Todas', tech: 'Todos', status: 'Todos', q: '', id: '', tour: '' }, 'demo-tour-secondary')}${btn('Refazer visita', tourPatch(0), 'demo-tour-secondary', 'reset')}${close('Fechar aviso de conclusão', { tour: '' })}</div></section>`;
  }
  if (!state.tour && state.resume) {
    const item = TOUR[Number(state.resume) - 1];
    return `<section class="demo-tour is-paused" aria-labelledby="demo-tour-title" data-tour-region><p class="demo-tour-copy"><strong id="demo-tour-title">Visita guiada pausada</strong> na etapa ${state.resume} de 4 · ${item.name}</p><div class="demo-tour-actions"><button type="button" class="demo-tour-next" data-tour-focus ${patchAttr(tourPatch(Number(state.resume) - 1))}>Retomar etapa ${state.resume}${icon('chevron')}</button>${close('Encerrar visita guiada', { tour: '', resume: '' })}</div></section>`;
  }
  if (!state.tour) return '';
  const step = Number(state.tour) - 1;
  const item = TOUR[step];
  const concluding = step === 3 && state.id;
  const track = TOUR.map((_, index) => `<li class="${index < step ? 'is-done' : index === step ? 'is-current' : ''}"></li>`).join('');
  const previous = step ? `<button type="button" class="demo-tour-back" ${patchAttr(tourPatch(step - 1))} aria-label="Etapa anterior: ${TOUR[step - 1].name}" title="Etapa anterior: ${TOUR[step - 1].name}">${icon('back')}<span>Anterior</span></button>` : '';
  return `<section class="demo-tour" aria-labelledby="demo-tour-title" data-tour-region><div class="demo-tour-progress"><strong id="demo-tour-title">Visita guiada</strong><span class="demo-tour-step">Etapa ${step + 1} de 4 · ${item.name}</span><ol class="demo-tour-track" aria-hidden="true">${track}</ol></div><p class="demo-tour-copy">${item.text}</p><div class="demo-tour-actions">${previous}<button type="button" class="demo-tour-next" data-tour-focus ${patchAttr(concluding ? CONCLUDE : tourPatch(Math.min(step + 1, 3)))}>${concluding ? 'Concluir visita' : item.next}${icon(concluding ? 'check' : 'chevron')}</button>${close('Sair da visita guiada', { tour: '', resume: '' })}</div></section>`;
}

function sidebar(state) {
  return `<aside class="demo-sidebar"><h2 class="demo-workspace-title">Serviços</h2><nav class="demo-nav" aria-label="Navegação de Serviços">${Object.entries(VIEWS).map(([key, view]) => `<button type="button" class="demo-nav-item${state.view === key ? ' is-active' : ''}" ${patchAttr({ view: key, id: '' })} ${state.view === key ? 'aria-current="page"' : ''}>${icon(view.icon)}<span>${view.name}</span></button>`).join('')}</nav><div class="demo-sidebar-bottom"><button type="button" class="demo-home-button" data-app-home>${icon('back')}<span>Voltar ao início</span></button></div></aside>`;
}

function selectControl(state, field, label, options) {
  return `<div class="demo-select-control"><span>${label}</span><span class="demo-select-wrap"><select data-demo-filter="${field}" aria-label="${label}">${options.map(option => `<option value="${esc(option)}"${state[field] === option ? ' selected' : ''}>${esc(option)}</option>`).join('')}</select>${icon('down')}</span></div>`;
}

function filters(state) {
  const isFiltered = state.unit !== 'Todas' || state.tech !== 'Todos' || state.status !== 'Todos' || state.q;
  const technicians = ['Todos', ...TECH.filter(tech => state.unit === 'Todas' || tech.unit === state.unit).map(tech => tech.name)];
  return `<div class="demo-filters">${selectControl(state, 'unit', 'Filial', ['Todas', 'Matriz', 'Tailândia'])}${selectControl(state, 'tech', 'Técnico', technicians)}${state.view === 'orders' ? selectControl(state, 'status', 'Status', ['Todos', 'Em aberto', ...STATUS]) : ''}${isFiltered ? btn('Limpar filtros', { unit: 'Todas', tech: 'Todos', status: 'Todos', q: '', id: '' }, 'demo-reset-button', 'reset') : ''}</div>`;
}

function metric(label, value, extra = '') {
  const formatted = value.replace('R$', '<span class="demo-currency">R$</span>').replace(' mil', ' <span class="demo-value-unit">mil</span>');
  return `<div class="demo-metric ${extra}"><span class="demo-metric-label">${label}</span><strong class="demo-metric-value">${formatted}</strong></div>`;
}

function metrics(state) {
  const data = calc(selectedTech(state));
  const orders = state.view === 'orders' ? filteredOrders(state) : selectedOrders(state);
  const open = openOrders(orders);
  if (state.view === 'filial') return `<div class="demo-metrics">${metric('Ponto de equilíbrio', data.pe === null ? 'Não aplicável' : mil(data.pe))}${metric('Receita líquida', mil(data.rev))}${metric('Desvio do equilíbrio', data.gap === null ? 'Não aplicável' : signedMil(data.gap), data.gap < 0 ? 'is-negative' : 'is-positive')}${metric('Cobertura', `${br(data.cov, 1)}%`)}</div>`;
  if (state.view === 'orders') return `<div class="demo-metrics">${metric('Saldo a faturar', mil(sum(orders, 'balance')))}${metric('Ordens no recorte', br(orders.length))}${metric('Em aberto', br(open.length))}${metric('Já faturado', mil(sum(orders, 'billed')))}</div>`;
  return `<div class="demo-metrics">${metric(state.view === 'team' ? 'Receita atribuída' : 'Receita líquida', mil(data.rev))}${metric('Resultado gerencial', mil(data.result), data.result < 0 ? 'is-negative' : '')}${metric('Ponto de equilíbrio', data.pe === null ? 'Não aplicável' : mil(data.pe))}${metric('Provisão de OS', mil(sum(open, 'balance')))}</div>`;
}

function revenueChart(techs) {
  const values = MONTH.map((_, index) => calc(techs, index));
  const max = Math.ceil(Math.max(...values.map(value => Math.max(value.rev, value.pe || 0))) / 100000) * 100000 || 100000;
  const left = 45, right = 615, top = 24, bottom = 239;
  const x = index => left + (right - left) * index / 5;
  const y = value => bottom - (bottom - top) * value / max;
  const line = values.map((value, index) => `${index ? 'L' : 'M'}${x(index)},${y(value.rev)}`).join(' ');
  const equilibrium = values[0].pe || 0;
  const grid = [0, 1, 2, 3, 4].map(index => {
    const value = max * index / 4;
    return `<g class="demo-chart-grid"><line x1="${left}" y1="${y(value)}" x2="${right}" y2="${y(value)}"/><text x="${left - 12}" y="${y(value) + 4}" text-anchor="end">${br(value / 1000)}</text></g>`;
  }).join('');
  const distances = [0];
  for (let index = 1; index < values.length; index++) {
    distances.push(distances[index - 1] + Math.hypot(x(index) - x(index - 1), y(values[index].rev) - y(values[index - 1].rev)));
  }
  const distance = distances.at(-1) || 1;
  const points = values.map((value, index) => `<g class="demo-chart-point" style="--point-delay:${Math.round(300 + distances[index] / distance * 1200)}ms" tabindex="0" role="img" aria-label="${MONTH[index]}: receita ${cash(value.rev)}, equilíbrio ${cash(value.pe || 0)}"><title>${MONTH[index]}: receita ${cash(value.rev)}. Equilíbrio ${cash(value.pe || 0)}.</title><circle class="demo-chart-hit" cx="${x(index)}" cy="${y(value.rev)}" r="17"/><circle class="demo-chart-dot" cx="${x(index)}" cy="${y(value.rev)}" r="${index === 5 ? 6.5 : 3.5}"/><text class="demo-chart-point-value${index === 5 ? ' is-last' : ''}" x="${x(index)}" y="${y(value.rev) - 15}" text-anchor="${index === 5 ? 'end' : index === 0 ? 'start' : 'middle'}">${br(value.rev / 1000)}</text><text class="demo-chart-month" x="${x(index)}" y="266" text-anchor="middle">${MONTH[index]}</text></g>`).join('');
  return `<div class="demo-chart-legend"><span><i class="demo-legend-line"></i>Receita</span><span><i class="demo-legend-dashed"></i>Equilíbrio</span><small>R$ mil</small></div><svg class="demo-revenue-chart" viewBox="0 0 645 285" role="img" aria-labelledby="demo-chart-title demo-chart-desc"><title id="demo-chart-title">Receita e ponto de equilíbrio</title><desc id="demo-chart-desc">${MONTH.map((month, index) => `${month}: receita ${cash(values[index].rev)}`).join('; ')}. Ponto de equilíbrio: ${cash(equilibrium)}.</desc>${grid}<path class="demo-revenue-area" d="${line} L${right},${bottom} L${left},${bottom} Z"/><line class="demo-equilibrium-line" x1="${left}" y1="${y(equilibrium)}" x2="${right}" y2="${y(equilibrium)}"/><path class="demo-revenue-line" pathLength="1" d="${line}"/>${points}</svg>`;
}

function branchComparison(state) {
  const techs = selectedTech(state);
  const units = ['Matriz', 'Tailândia'].map(unit => ({ unit, techs: techs.filter(tech => tech.unit === unit) })).filter(unit => unit.techs.length);
  const range = Math.max(...units.map(item => { const data = calc(item.techs); return Math.max(data.rev, data.pe || 0); })) * 1.15;
  return `<div class="demo-branches">${units.map(item => {
    const data = calc(item.techs);
    return `<button type="button" class="demo-branch${data.gap < 0 ? ' is-negative' : ''}" aria-label="Analisar filial ${item.unit}" ${patchAttr({ view: 'filial', unit: item.unit, tech: 'Todos', status: 'Todos', q: '', id: '' })}><div class="demo-branch-heading"><strong>${item.unit}</strong>${icon('chevron')}</div><div class="demo-branch-values"><div><strong>${mil(data.rev)}</strong><span>Receita</span></div><div class="demo-branch-gap ${data.gap < 0 ? 'is-negative' : 'is-positive'}"><strong>${signedMil(data.gap)}</strong><span>vs. equilíbrio</span></div></div><div class="demo-branch-track"><span style="width:${data.rev / range * 100}%" class="${data.gap < 0 ? 'is-below' : ''}"></span><i style="left:${(data.pe || 0) / range * 100}%" title="Ponto de equilíbrio: ${cash(data.pe || 0)}"></i></div><div class="demo-branch-caption"><span>Equilíbrio ${mil(data.pe || 0)}</span><strong>${br(data.cov, 1)}%</strong></div><span class="demo-branch-action">Analisar filial${icon('arrow')}</span></button>`;
  }).join('')}</div>`;
}

function panel(title, content, className = '', action = '') {
  return `<section class="demo-panel ${className}"><header class="demo-panel-header"><h2>${title}</h2>${action}</header>${content}</section>`;
}

function executiveView(state) {
  return `<div class="demo-two-columns">${panel('Receita e equilíbrio', revenueChart(selectedTech(state)), 'demo-chart-panel')}${panel('Filiais', branchComparison(state), 'demo-branch-panel')}</div>`;
}

function financialRow(label, value, modifier = '') {
  return `<div class="demo-financial-row ${modifier}"><span>${label}</span><strong>${value}</strong></div>`;
}

function branchView(state) {
  const data = calc(selectedTech(state));
  const rows = financialRow('Receita líquida', cash(data.rev)) + financialRow('Custos e despesas variáveis', `− ${cash(data.v)}`) + financialRow('Margem de contribuição', `${cash(data.rev - data.v)} <span class="demo-inline-note">${br(data.mc * 100)}%</span>`, 'is-subtotal') + financialRow('Custos e despesas fixos', `− ${cash(data.f)}`) + financialRow('Resultado gerencial', cash(data.result), `is-total ${data.result < 0 ? 'is-negative' : ''}`);
  const formula = `<details class="demo-method-disclosure"><summary>${icon('info')}Cálculo do equilíbrio</summary><div class="demo-equation">${cash(data.f)} <span>÷</span> ${br(data.mc * 100)}% <span>=</span> <strong>${data.pe === null ? 'Não aplicável' : cash(data.pe)}</strong></div><p>Gastos fixos divididos pela margem de contribuição. Margem nula ou negativa torna o equilíbrio não aplicável. A composição dos gastos e o rateio por técnico serão validados com a Controladoria.</p></details>`;
  return `<div class="demo-two-columns demo-financial-columns">${panel('Formação do resultado', `<div class="demo-financial">${rows}</div>${formula}`)}${panel('Filiais', branchComparison(state), 'demo-branch-panel')}</div><div class="demo-section-action">${btn('Ver equipe técnica', { view: 'team', id: '' },'demo-text-button', 'arrow')}</div>`;
}

function teamView(state) {
  const techs = selectedTech(state);
  const rows = techs.map(tech => {
    const data = calc([tech]);
    const orders = openOrders(OS.filter(order => order.tech === tech.name));
    const toOrders = patchAttr({ view: 'orders', tech: tech.name, unit: tech.unit, status: 'Em aberto', q: '', id: '' });
    return `<tr class="${state.tech === tech.name ? 'is-selected' : ''}"><td><button type="button" class="demo-person-button" aria-label="Ver ordens em aberto de ${tech.name}" ${toOrders}><span><strong>${tech.name}</strong><small>${tech.unit}<span class="demo-row-action">Ver ordens</span></small></span>${icon('arrow')}</button></td><td class="demo-numeric">${mil(data.rev)}</td><td class="demo-numeric">${mil(data.cost)}</td><td class="demo-numeric">${mil(data.pe || 0)}</td><td class="demo-numeric ${data.result < 0 ? 'demo-negative' : ''}">${mil(data.result)}</td><td class="demo-numeric">${orders.length}</td><td class="demo-numeric"><button type="button" class="demo-table-link" aria-label="Provisão de ${tech.name}: ${mil(sum(orders, 'balance'))}. Ver ordens em aberto" ${toOrders}>${mil(sum(orders, 'balance'))}${icon('chevron')}</button></td></tr>`;
  }).join('');
  const body = `<div class="demo-table-wrap"><table class="demo-table"><thead><tr><th scope="col">Técnico</th><th scope="col" class="demo-numeric">Receita</th><th scope="col" class="demo-numeric">Gastos totais</th><th scope="col" class="demo-numeric">Equilíbrio</th><th scope="col" class="demo-numeric">Resultado</th><th scope="col" class="demo-numeric">OS abertas</th><th scope="col" class="demo-numeric">Provisão</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  return `${panel(`${techs.length} ${techs.length === 1 ? 'técnico' : 'técnicos'}`, body, 'demo-team-panel', btn('Ver ordens em aberto', { view: 'orders', status: 'Em aberto', q: '', id: '' }, 'demo-text-button', 'arrow'))}<details class="demo-method-disclosure"><summary>${icon('info')}Critérios de atribuição</summary><p>Serviços e Controladoria definirão o rateio de receita e gastos, inclusive quando mais de um técnico participa da OS. O total atribuído deve conciliar com a filial.</p></details>`;
}

function statusClass(status) {
  return ({ 'Em execução': 'is-executing', 'Aguardando peça': 'is-waiting', 'A faturar': 'is-billing', Faturada: 'is-billed' })[status] || '';
}

function statusOverview(state) {
  const all = selectedOrders(state);
  return `<div class="demo-status-overview" aria-label="Carteira por status">${STATUS.map(status => {
    const items = all.filter(order => order.status === status);
    return `<button type="button" class="demo-status-summary ${statusClass(status)}${state.status === status ? ' is-selected' : ''}" ${patchAttr({ status: state.status === status ? 'Todos' : status, id: '' })} aria-pressed="${state.status === status}" title="${state.status === status ? 'Mostrar todos os status' : `Filtrar por ${status}`}"><span class="demo-status-summary-title">${status}<span>${items.length}</span></span><strong>${mil(sum(items, 'balance'))}</strong></button>`;
  }).join('')}</div>`;
}

function ordersView(state) {
  const orders = filteredOrders(state);
  const search = `<form class="demo-search" data-demo-search role="search"><label class="demo-search-field">${icon('search')}<span class="demo-sr-only">Buscar por número da OS</span><input type="search" name="q" maxlength="80" value="${esc(state.q)}" placeholder="Buscar OS" autocomplete="off"/></label><button type="submit">Buscar</button></form>`;
  const rows = orders.map(order => `<tr class="${state.id === order.id ? 'is-selected' : ''}"><td><button type="button" class="demo-order-link" data-order-id="${order.id}" ${patchAttr({ id: order.id })}>${order.id}${icon('chevron')}</button></td><td>${order.unit}</td><td>${order.tech}</td><td><span class="demo-order-status ${statusClass(order.status)}"><i></i>${order.status}</span></td><td class="demo-numeric">${cash(order.approved)}</td><td class="demo-numeric">${cash(order.billed)}</td><td class="demo-numeric demo-balance">${cash(order.balance)}</td></tr>`).join('');
  const clearAll = btn('Limpar filtros', { unit: 'Todas', tech: 'Todos', status: 'Todos', q: '', id: '' }, 'demo-secondary-button', 'reset');
  const empty = state.q
    ? `<div class="demo-empty">${icon('search')}<h3>Nenhuma ordem para “${esc(state.q)}”</h3><p>A busca considera o número da OS dentro do recorte atual.</p><div class="demo-empty-actions">${btn('Limpar busca', { q: '', id: '' }, 'demo-primary-button', 'close')}${clearAll}</div></div>`
    : `<div class="demo-empty">${icon('search')}<h3>Nenhuma ordem encontrada</h3><p>Não há ordens com este status no recorte atual.</p>${clearAll}</div>`;
  return `${statusOverview(state)}<section class="demo-panel demo-orders-panel"><header class="demo-panel-header"><h2>${orders.length} ${orders.length === 1 ? 'ordem' : 'ordens'}</h2><div class="demo-table-actions">${search}<button type="button" class="demo-export-button" data-demo-export ${orders.length ? '' : 'disabled'} aria-label="Baixar CSV das ordens deste recorte">${icon('download')}<span>Exportar</span></button></div></header>${orders.length ? `<div class="demo-table-wrap"><table class="demo-table demo-orders-table"><thead><tr><th scope="col">Ordem</th><th scope="col">Filial</th><th scope="col">Técnico</th><th scope="col">Status</th><th scope="col" class="demo-numeric">Aprovado</th><th scope="col" class="demo-numeric">Faturado</th><th scope="col" class="demo-numeric">Saldo a faturar</th></tr></thead><tbody>${rows}</tbody></table></div>` : empty}<div class="demo-orders-footer"><details class="demo-inline-disclosure"><summary>${icon('info')}Cálculo da provisão</summary><p>Saldo aprovado ainda não faturado das OS abertas elegíveis. Cada ordem conta uma vez. Faturamento parcial reduz o saldo. Status, cancelamentos, estornos, garantia e data de corte serão homologados.</p></details><span>Posição em 30/11/2026</span></div></section>`;
}

function drawer(state) {
  if (!state.id) return '';
  const order = OS.find(item => item.id === state.id);
  if (!order) return '';
  const percent = order.approved ? order.billed / order.approved * 100 : 0;
  const inTour = state.tour === '4';
  // In the guided visit the conclusion lives in the fixed footer, next to the ordinary way back.
  const conclude = inTour ? `<button type="button" class="demo-primary-button" data-drawer-focus ${patchAttr(CONCLUDE)}>Concluir visita${icon('check')}</button>` : '';
  const kicker = inTour ? `<span class="demo-drawer-kicker">Visita guiada · Etapa 4 de 4</span>` : '';
  return `<div class="demo-drawer-backdrop" data-demo-backdrop><section class="demo-drawer" role="dialog" aria-modal="true" aria-labelledby="demo-order-title" tabindex="-1"><header class="demo-drawer-header"><div>${kicker}<h2 id="demo-order-title">${order.id}</h2><span class="demo-order-status ${statusClass(order.status)}"><i></i>${order.status}</span></div><button type="button" class="demo-close-button" ${patchAttr({ id: '' })} aria-label="Fechar ficha e voltar à carteira">${icon('close')}</button></header><div class="demo-drawer-content"><h3 class="demo-job-title">${order.job}</h3><dl class="demo-order-info"><div><dt>Filial</dt><dd>${order.unit}</dd></div><div><dt>Técnico</dt><dd>${order.tech}</dd></div><div><dt>Equipamento</dt><dd>${order.machine}</dd></div><div><dt>Abertura</dt><dd>${String(order.day).padStart(2, '0')}/11/2026</dd></div></dl><div class="demo-drawer-balance"><span>Saldo a faturar</span><strong>${cash(order.balance)}</strong></div><section class="demo-balance-calculation" aria-label="Composição do saldo">${financialRow('Valor aprovado', cash(order.approved))}${financialRow('Faturamento acumulado', `− ${cash(order.billed)}`)}<div class="demo-billing-track" role="img" aria-label="${br(percent, 1)}% do valor aprovado já faturado"><span style="width:${percent}%"></span></div><div class="demo-billing-caption"><span>${br(percent, 1)}% faturado</span><span>${br(100 - percent, 1)}% pendente</span></div></section></div><footer class="demo-drawer-footer${inTour ? ' is-tour' : ''}"${inTour ? ' data-tour-region' : ''}><button type="button" class="demo-secondary-button" ${patchAttr({ id: '' })}>${icon('back')}Voltar à carteira</button>${conclude}</footer></section></div>`;
}

export function renderDemo(input = {}, { motion = 'enter' } = {}) {
  const motionMode = ['enter', 'update', 'none'].includes(motion) ? motion : 'none';
  const state = normalizeDemoState(input);
  const view = VIEWS[state.view];
  const content = { exec: executiveView, filial: branchView, team: teamView, orders: ordersView }[state.view](state);
  const activeUnit = state.unit !== 'Todas' ? state.unit : TECH.find(tech => tech.name === state.tech)?.unit || '';
  const breadcrumb = activeUnit ? `<nav class="demo-breadcrumb" aria-label="Recorte selecionado">${btn('Todas as filiais', { view: 'exec', unit: 'Todas', tech: 'Todos', status: 'Todos', q: '', id: '' }, 'demo-crumb')}${icon('chevron')}${btn(activeUnit, { view: 'filial', unit: activeUnit, tech: 'Todos', status: 'Todos', q: '', id: '' }, 'demo-crumb')}${state.tech !== 'Todos' ? `${icon('chevron')}${btn(state.tech, { view: 'team', unit: activeUnit, tech: state.tech, status: 'Todos', q: '', id: '' }, 'demo-crumb')}` : ''}</nav>` : '';
  // One guide control at a time, always at the top of the workspace: start, progress, pause or conclusion.
  const band = tourBand(state);
  const start = band ? '' : `<button type="button" class="demo-tour-start" data-tour-focus ${patchAttr(tourPatch(0))} aria-describedby="demo-tour-start-hint">${icon('play')}<span>Visita guiada</span></button><span class="demo-sr-only" id="demo-tour-start-hint">Quatro etapas, do consolidado até a OS-260131. Reinicia o recorte no consolidado.</span>`;
  return `<div class="demo-app motion-${motionMode}"><div class="demo-layout">${sidebar(state)}<main class="demo-main" id="demo-main">${band}<header class="demo-page-header"><div><h1 tabindex="-1">${view.name}</h1>${breadcrumb}</div><div class="demo-page-tools">${start}<time class="demo-period" datetime="2026-11">Novembro de 2026</time></div></header>${filters(state)}${metrics(state)}<div class="demo-view-content">${content}</div></main></div>${drawer(state)}</div>`;
}

function exportCSV(state) {
  const columns = ['Ordem', 'Filial', 'Técnico', 'Status', 'Valor aprovado (R$)', 'Faturado (R$)', 'Saldo a faturar (R$)'];
  const quote = value => `"${String(value).replace(/"/g, '""')}"`;
  const rows = filteredOrders(state).map(order => [order.id, order.unit, order.tech, order.status, order.approved.toFixed(2).replace('.', ','), order.billed.toFixed(2).replace('.', ','), order.balance.toFixed(2).replace('.', ',')]);
  const csv = '\uFEFF' + [columns, ...rows].map(row => row.map(quote).join(';')).join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'primaq-ordens-demonstrativas-novembro-2026.csv';
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

let activeCleanup = null;
let lastOpenedOrder = '';

export function bindDemo(root, input, navigate) {
  if (activeCleanup) activeCleanup();
  const state = normalizeDemoState(input);
  const controller = new AbortController();
  const { signal } = controller;
  const request = patch => navigate(nextDemoState(state, patch));
  root.addEventListener('click', event => {
    const target = event.target.closest('[data-demo-patch], [data-demo-export], [data-demo-backdrop]');
    if (!target || !root.contains(target)) return;
    if (target.hasAttribute('data-demo-patch')) {
      request(JSON.parse(target.dataset.demoPatch));
    } else if (target.hasAttribute('data-demo-export')) {
      exportCSV(state);
    } else if (target.hasAttribute('data-demo-backdrop') && event.target === target) {
      request({ id: '' });
    }
  }, { signal });
  root.addEventListener('change', event => {
    const field = event.target.dataset.demoFilter;
    if (!field) return;
    request({ [field]: event.target.value, ...(field === 'unit' ? { tech: 'Todos' } : {}), id: '' });
  }, { signal });
  root.addEventListener('submit', event => {
    if (!event.target.matches('[data-demo-search]')) return;
    event.preventDefault();
    request({ q: new FormData(event.target).get('q').toString().slice(0, 80), id: '' });
  }, { signal });
  const dialog = root.querySelector('.demo-drawer');
  const layout = root.querySelector('.demo-layout');
  const outside = [layout, root.querySelector('.site-header'), document.querySelector('.skip-link')].filter(Boolean);
  const previousInert = outside.map(element => element.inert);
  const priorOverflow = document.body.style.overflow;
  let focusFrame = 0;
  if (dialog) {
    lastOpenedOrder = state.id;
    outside.forEach(element => { element.inert = true; });
    document.body.style.overflow = 'hidden';
    focusFrame = requestAnimationFrame(() => (dialog.querySelector('[data-drawer-focus]') || dialog.querySelector('.demo-close-button')).focus({ preventScroll: true }));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') { event.preventDefault(); request({ id: '' }); }
      if (event.key !== 'Tab') return;
      const focusable = [...dialog.querySelectorAll('button:not([disabled]), a[href], input, select, [tabindex="0"]')];
      const first = focusable[0], last = focusable.at(-1);
      if (!dialog.contains(document.activeElement)) { event.preventDefault(); first.focus(); return; }
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }, { signal });
  } else if (lastOpenedOrder) {
    // After concluding the visit, focus belongs to the conclusion notice, not to the order row.
    const previous = state.tour === 'fim' ? null : root.querySelector(`[data-order-id="${lastOpenedOrder}"]`);
    if (previous) focusFrame = requestAnimationFrame(() => previous.focus({ preventScroll: true }));
    lastOpenedOrder = '';
  }
  const cleanup = () => {
    controller.abort();
    cancelAnimationFrame(focusFrame);
    if (dialog) document.body.style.overflow = priorOverflow;
    outside.forEach((element, index) => { element.inert = previousInert[index]; });
    if (activeCleanup === cleanup) activeCleanup = null;
  };
  activeCleanup = cleanup;
  return cleanup;
}
