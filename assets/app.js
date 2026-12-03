import { normalizeDemoState, renderDemo, bindDemo, tourAnnouncement } from './demo.js';
import { enhanceFilters } from './filters.js';

const app = document.querySelector('#app');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const icons = {
  play: '<path d="m9 5 10 7-10 7z"/>',
  fullscreen: '<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
  shrink: '<path d="M3 8h5V3m8 0v5h5M8 21v-5H3m18 0h-5v5"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4"/>',
  exec: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  filial: '<path d="M3 21h18M5 21V5l8-2v18M13 9h6v12M8 7v2m0 3v2m0 3v1m8-6v2m0 3v1"/>',
  team: '<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 4v3"/>',
  orders: '<rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6m-6 4h6"/>',
};
const icon = name => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || ''}</svg>`;
const INITIAL = { p: 'home', ...normalizeDemoState({}), step: '1' };
let state = readState();
let cleanupDemo;
let cleanupFilters;
let currentTransition;
let feedbackTimer;

function readState() {
  const input = Object.fromEntries(new URLSearchParams(location.hash.slice(1)));
  return { p: ['home', 'demo', 'plan'].includes(input.p) ? input.p : 'home', ...normalizeDemoState(input), step: /^[1-4]$/.test(input.step) ? input.step : '1' };
}

function route(patch) {
  const next = { ...state, ...patch };
  const params = new URLSearchParams(Object.entries(next).filter(([key, value]) => value !== INITIAL[key]));
  const hash = params.toString();
  if (location.hash.slice(1) === hash) return;
  location.hash = hash;
}

function demoLink(view = 'exec', extra = {}) {
  return '#'+ new URLSearchParams({ p: 'demo', view, ...extra });
}

// Recurring navigation returns to the current slice; going back to the consolidated view stays an explicit action.
function panelLink() {
  const keep = Object.fromEntries(['view', 'unit', 'tech', 'status', 'q', 'tour', 'resume'].filter(key => state[key] !== INITIAL[key]).map(key => [key, state[key]]));
  return demoLink(state.view, keep);
}

function header() {
  return `<header class="site-header flex items-center justify-between">
    <a class="site-brand flex items-center" href="#p=home" aria-label="PRIMAQ. Início"><img src="assets/logo-header.png" width="196" height="23" alt="CASE IH e PRIMAQ Agrícola"></a>
    <nav class="site-nav flex items-center" aria-label="Navegação principal">
      <a href="#p=home" ${state.p === 'home' ? 'aria-current="page"' : ''}>Início</a>
      <a href="${panelLink()}" ${state.p === 'demo' ? 'aria-current="page"' : ''}>Painel</a>
      <a href="#p=plan" ${state.p === 'plan' ? 'aria-current="page"' : ''}>Implantação</a>
    </nav>
    <div class="site-tools flex items-center"><button type="button" data-fullscreen class="fullscreen-button" aria-label="${document.fullscreenElement ? 'Sair da tela cheia' : 'Abrir em tela cheia'}" title="Tela cheia">${icon(document.fullscreenElement ? 'shrink' : 'fullscreen')}</button></div>
  </header>`;
}

function home() {
  const entries = [['exec', 'Resultados'], ['filial', 'Filiais'], ['team', 'Equipe técnica'], ['orders', 'Ordens de serviço']];
  return `<main id="main" class="home-main" tabindex="-1">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-visual"><img class="hero-image" src="assets/Axial-FLow_em_campo_colhendo.webp" width="1920" height="1080" alt="Colheitadeira CASE IH em operação no campo" fetchpriority="high"></div>
      <div class="hero-content">
        <h1 id="hero-title"><span>Gestão de</span> <span>serviços.</span></h1>
        <div class="hero-context flex items-center"><span>Matriz</span><i aria-hidden="true"></i><span>Tailândia</span></div>
        <div class="hero-actions">
          <div class="hero-choice"><a class="button button-red" href="${demoLink('exec', { tour: '1' })}" aria-describedby="hero-guided-hint">Visita guiada ${icon('chevron')}</a><small id="hero-guided-hint">4 etapas, do consolidado à OS</small></div>
          <div class="hero-choice"><a class="hero-guide" href="${demoLink()}" aria-describedby="hero-free-hint">Explorar livremente ${icon('chevron')}</a><small id="hero-free-hint">Todas as visões e filtros</small></div>
        </div>
      </div>
    </section>
    <nav class="entry-rail" aria-label="Acesso direto às visões">${entries.map(([view, name]) => `<a class="entry-link" href="${demoLink(view)}"><span class="entry-icon">${icon(view)}</span><h2>${name}</h2><span class="entry-chevron">${icon('chevron')}</span></a>`).join('')}</nav>
  </main>`;
}

const STEPS = [
  { name: 'Mapear', proof: 'Amostra validada e regras registradas.', owner: 'Serviços + Controladoria + TI', items: [['Dados do Solution', 'Confirmar campos, chaves e forma de extração.'], ['Regras de negócio', 'Definir receita, gastos e status elegíveis.'], ['Pontos focais', 'Alinhar responsáveis e prioridades.']] },
  { name: 'Conciliar', proof: 'Receita, gastos e carteira conciliados.', owner: 'Controladoria + Serviços', items: [['Fechamento mensal', 'Conciliar receita e gastos por filial.'], ['Contribuição da equipe', 'Validar a atribuição de valores por técnico.'], ['Carteira de serviços', 'Conferir saldos, quantidades e faturamento parcial.']] },
  { name: 'Construir', proof: 'Quatro visões e percurso até a OS aprovados.', owner: 'Desenvolvimento + Serviços', items: [['Modelo de dados', 'Organizar as informações do Solution.'], ['Relatório Power BI', 'Construir quatro páginas e a ficha de OS.'], ['Navegação conectada', 'Preservar o contexto entre filiais, equipe e ordens.']] },
  { name: 'Homologar', proof: 'Relatório publicado no ambiente PRIMAQ.', owner: 'Serviços + Controladoria + TI', items: [['Aceite do negócio', 'Reproduzir um caso de cada filial até a OS.'], ['Acesso e atualização', 'Conferir extração, frequência e permissões.'], ['Entrega assistida', 'Disponibilizar relatório editável e roteiro de uso.']] }
];

function plan() {
  const step = Number(state.step) - 1;
  const item = STEPS[step];
  return `<main id="main" class="plan-main" tabindex="-1">
    <div class="plan-heading flex items-end justify-between"><h1>Implantação</h1><div class="plan-time"><strong>4 <span>semanas estimadas</span></strong><p>Após a liberação dos acessos e das regras.</p></div></div>
    <div class="plan-tabs grid grid-cols-4" role="tablist" aria-label="Etapas do projeto">${STEPS.map((s, i) => `<button type="button" id="step-${i + 1}" role="tab" aria-selected="${step === i}" aria-controls="step-panel" tabindex="${step === i ? '0' : '-1'}" class="plan-tab ${step === i ? 'is-active' : ''}" data-step="${i + 1}"><span class="plan-tab-num">${i + 1}</span><span><small>Semana ${i + 1}</small><strong>${s.name}</strong></span>${icon(i < step ? 'check' : 'chevron')}</button>`).join('')}</div>
    <div class="plan-workspace grid">
      <section class="plan-detail" id="step-panel" role="tabpanel" aria-labelledby="step-${step + 1}" tabindex="0"><div class="plan-detail-title"><h2>${item.proof}</h2><p>${item.owner}</p></div><div class="plan-task-list">${item.items.map(([title, body]) => `<details class="plan-task"><summary><span>${title}</span>${icon('chevron')}</summary><p>${body}</p></details>`).join('')}</div></section>
      <aside class="plan-deliverables"><h2>Entregas</h2><ul><li>Modelo de dados</li><li>Relatório Power BI editável</li><li>Quatro visões e ficha da OS</li><li>Publicação e roteiro de uso</li></ul><a class="plan-pdf" href="docs/PRIMAQ-Servicos-Proposta.pdf" target="_blank" rel="noopener">${icon('download')}Escopo completo</a></aside>
    </div>
    <div class="plan-bottom flex items-center justify-between"><a href="#p=home">Início</a><a class="button button-red" href="${demoLink()}">Abrir painel</a></div>
  </main>`;
}

function desktopNotice() {
  return `<aside class="desktop-notice" aria-label="Experiência para computador">${icon('monitor')}<h2>Esta experiência é para desktop.</h2><p>Abra em um computador para explorar as telas, os gráficos e a navegação completa.</p><span>Resolução recomendada: 1280 px ou superior.</span></aside>`;
}

function render({ moveFocus = false, savedScroll = 0, motion = 'enter' } = {}) {
  cleanupFilters?.();
  cleanupDemo?.();
  app.innerHTML = `${header()}${state.p === 'demo' ? renderDemo(state, { motion }) : state.p === 'plan' ? plan() : home()}${desktopNotice()}`;
  document.body.className = `page-${state.p}`;
  const pageTitles = { home: 'Gestão de serviços', demo: { exec: 'Visão executiva', filial: 'Equilíbrio por filial', team: 'Equipe técnica', orders: 'Ordens de serviço' }[state.view], plan: 'Implantação' };
  document.title = `PRIMAQ | ${pageTitles[state.p]}`;
  if (state.p === 'demo') {
    cleanupDemo = bindDemo(app, state, patch => route({ ...patch, p: 'demo' }));
    cleanupFilters = enhanceFilters(app);
    const workspace = app.querySelector('.demo-main');
    if (workspace && !app.querySelector('#main')) workspace.id = 'main';
  }
  app.querySelector('[data-fullscreen]')?.addEventListener('click', toggleFullscreen);
  app.querySelector('[data-app-home]')?.addEventListener('click', () => route({ p: 'home' }));
  app.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => route({ step: button.dataset.step })));
  app.querySelector('[role="tablist"]')?.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const index = Number(state.step) - 1;
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? 3 : (index + (event.key === 'ArrowRight' ? 1 : 3)) % 4;
    route({ step: String(next + 1) });
  });
  if (moveFocus && !state.id) {
    const target = app.querySelector('#main');
    if (target) {
      if (!reducedMotion.matches) target.classList.add('route-enter');
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
  }
  scrollTo({ top: savedScroll, behavior: 'instant' });
}

function announce(message) {
  const element = document.querySelector('#announcer');
  if (!element || !message) return;
  element.textContent = '';
  setTimeout(() => { element.textContent = message; }, 60);
}

function feedback(message) {
  const element = document.querySelector('#feedback');
  element.textContent = message;
  element.classList.add('is-visible');
  clearTimeout(feedbackTimer);
  feedbackTimer = setTimeout(() => element.classList.remove('is-visible'), 4200);
}

async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    feedback('Use F11 no navegador para ativar a tela cheia.');
  }
}

document.addEventListener('fullscreenchange', () => {
  const button = app.querySelector('[data-fullscreen]');
  if (button) {
    button.innerHTML = icon(document.fullscreenElement ? 'shrink' : 'fullscreen');
    button.setAttribute('aria-label', document.fullscreenElement ? 'Sair da tela cheia' : 'Abrir em tela cheia');
  }
});

document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  const main = app.querySelector('#main');
  if (main) { main.tabIndex = -1; main.focus({ preventScroll: true }); }
});

window.addEventListener('hashchange', () => {
  const previous = state;
  const focused = document.activeElement;
  const focusKey = focused?.dataset?.filterTrigger || focused?.dataset?.demoFilter;
  const isSearch = focused?.matches('[name="q"]');
  const selection = isSearch ? focused.selectionStart : 0;
  const previousStep = focused?.dataset?.step || (focused?.matches('[role="tab"]') ? previous.step : '');
  state = readState();
  const changedPage = previous.p !== state.p || previous.view !== state.view;
  const changedFilter = ['unit', 'tech', 'status', 'q'].some(key => previous[key] !== state[key]);
  const startedTour = !/^[1-4]$/.test(previous.tour) && state.tour === '1';
  const closedDrawer = previous.p === 'demo' && state.p === 'demo' && previous.id && !state.id;
  // Guide transitions are task transitions: the step, its context and its next action start at the top.
  const tourMoved = state.p === 'demo' && (previous.tour !== state.tour || previous.resume !== state.resume);
  const fromGuide = !!focused?.closest?.('[data-tour-region], .demo-tour-start');
  const savedScroll = changedPage || (tourMoved && state.tour) ? 0 : scrollY;
  const update = () => {
    render({ moveFocus: changedPage, savedScroll, motion: changedPage || startedTour ? 'enter' : changedFilter || tourMoved ? 'update' : 'none' });
    if (tourMoved) announce(tourAnnouncement(state));
    if (tourMoved && !state.id && (state.tour || fromGuide)) app.querySelector('[data-tour-focus]')?.focus({ preventScroll: true });
    if (focusKey) (app.querySelector(`[data-filter-trigger="${focusKey}"]`) || app.querySelector(`[data-demo-filter="${focusKey}"]`))?.focus({ preventScroll: true });
    if (isSearch) {
      const input = app.querySelector('[name="q"]');
      input?.focus({ preventScroll: true });
      input?.setSelectionRange(selection, selection);
    }
    if (previousStep) app.querySelector(`[data-step="${state.step}"]`)?.focus({ preventScroll: true });
  };
  currentTransition?.skipTransition();
  if (changedPage && !reducedMotion.matches) {
    const order = page => page.p === 'home' ? 0 : page.p === 'plan' ? 5 : 1 + ['exec', 'filial', 'team', 'orders'].indexOf(page.view);
    document.documentElement.dataset.direction = order(state) < order(previous) ? 'back' : 'forward';
  }
  if (closedDrawer && !changedPage && !reducedMotion.matches && document.startViewTransition) {
    currentTransition = document.startViewTransition(update);
    currentTransition.finished.catch(() => {});
  } else update();
});

render();
