let nextFilterId = 0;
const fold = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR');
const chevron = '<svg class="demo-filter-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>';
const check = '<svg class="demo-filter-check" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3.5 8 3 3 6-6"/></svg>';

export function enhanceFilters(root) {
  const doc = root?.ownerDocument || (typeof document === 'undefined' ? null : document);
  if (typeof doc?.createElement !== 'function' || typeof root?.querySelectorAll !== 'function') return () => {};
  const releases = [], adapters = [];
  let active = null;
  const listen = (element, event, handler) => {
    element.addEventListener(event, handler);
    releases.push(() => element.removeEventListener(event, handler));
  };
  root.querySelectorAll('select[data-demo-filter]').forEach(select => {
    const host = select.parentElement;
    if (!host || select.dataset.filterEnhanced) return;
    const original = { hidden: select.hidden, tabindex: select.getAttribute('tabindex'), aria: select.getAttribute('aria-hidden') };
    const key = select.dataset.demoFilter, label = select.getAttribute('aria-label') || key;
    const control = doc.createElement('span');
    control.className = 'demo-filter';
    const trigger = doc.createElement('button');
    trigger.type = 'button';
    trigger.className = 'demo-filter-trigger';
    trigger.dataset.filterTrigger = key;
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.innerHTML = `<span class="demo-filter-value"></span>${chevron}`;
    const value = trigger.firstElementChild;
    const menu = doc.createElement('span');
    menu.className = 'demo-filter-menu';
    menu.id = `demo-filter-options-${++nextFilterId}`;
    menu.setAttribute('role', 'listbox');
    menu.setAttribute('aria-label', label);
    menu.setAttribute('aria-hidden', 'true');
    menu.inert = true;
    trigger.setAttribute('aria-controls', menu.id);
    const options = Array.from(select.options);
    const items = options.map(option => {
      const item = doc.createElement('button');
      item.type = 'button';
      item.className = 'demo-filter-option';
      item.setAttribute('role', 'option');
      item.tabIndex = -1;
      item.disabled = option.disabled;
      item.innerHTML = `<span></span>${check}`;
      item.firstElementChild.textContent = option.textContent;
      menu.append(item);
      return item;
    });
    let opened = false, index = Math.max(0, select.selectedIndex), query = '', typedAt = 0;
    const sync = () => {
      value.textContent = options[select.selectedIndex]?.textContent || '';
      trigger.setAttribute('aria-label', `${label}: ${value.textContent}`);
      trigger.disabled = select.disabled;
      items.forEach((item, i) => item.setAttribute('aria-selected', String(i === select.selectedIndex)));
    };
    const close = (restoreFocus = false) => {
      opened = false;
      query = '';
      typedAt = 0;
      if (active?.element === control) active = null;
      trigger.setAttribute('aria-expanded', 'false');
      control.classList.remove('is-open');
      items.forEach(item => { item.tabIndex = -1; });
      if (restoreFocus) trigger.focus({ preventScroll: true });
      menu.inert = true;
      menu.setAttribute('aria-hidden', 'true');
    };
    const focus = target => {
      index = (target + items.length) % items.length;
      items.forEach((item, i) => { item.tabIndex = i === index ? 0 : -1; });
      items[index]?.focus({ preventScroll: true });
      items[index]?.scrollIntoView?.({ block: 'nearest' });
    };
    const open = (target = select.selectedIndex) => {
      if (trigger.disabled || !items.length) return;
      if (active?.element !== control) active?.close();
      active = { element: control, close };
      opened = true;
      menu.inert = false;
      menu.removeAttribute('aria-hidden');
      trigger.setAttribute('aria-expanded', 'true');
      control.classList.add('is-open');
      focus(Math.max(0, target));
    };
    const choose = target => {
      if (items[target]?.disabled) return;
      select.value = options[target].value;
      sync();
      close(true);
      select.dispatchEvent(new Event('change', { bubbles: true }));
    };
    listen(trigger, 'click', () => opened ? close(true) : open());
    items.forEach((item, i) => listen(item, 'click', () => choose(i)));
    listen(select, 'change', sync);
    listen(control, 'focusout', event => {
      if (opened && !control.contains(event.relatedTarget)) close();
    });
    listen(control, 'keydown', event => {
      const pressed = event.key;
      if (pressed === 'Escape' && opened) { event.preventDefault(); event.stopPropagation(); close(true); return; }
      if (pressed === 'Tab' && opened) { close(true); return; }
      if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(pressed)) {
        event.preventDefault();
        const target = pressed === 'Home' ? 0 : pressed === 'End' ? items.length - 1 : opened ? index + (pressed === 'ArrowDown' ? 1 : -1) : select.selectedIndex;
        open((target + items.length) % items.length);
      } else if (pressed === 'Enter' || pressed === ' ') {
        event.preventDefault();
        if (event.target === trigger) opened ? close(true) : open();
        else choose(items.indexOf(event.target));
      } else if (pressed.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault();
        const now = Date.now(), letter = fold(pressed);
        query = now - typedAt > 700 ? letter : query + letter;
        typedAt = now;
        const term = Array.from(query).every(char => char === letter) ? letter : query;
        const start = term.length === 1 ? index + 1 : index;
        const match = options.map((_, i) => (start + i) % options.length).find(i => !items[i].disabled && fold(options[i].textContent).startsWith(term));
        if (match !== undefined) open(match);
      }
    });
    select.hidden = true;
    select.tabIndex = -1;
    select.setAttribute('aria-hidden', 'true');
    select.dataset.filterEnhanced = 'true';
    host.classList.add('has-custom-filter');
    control.append(trigger, menu);
    host.append(control);
    sync();
    adapters.push(() => {
      control.remove();
      host.classList.remove('has-custom-filter');
      select.hidden = original.hidden;
      for (const [name, saved] of [['tabindex', original.tabindex], ['aria-hidden', original.aria]]) saved === null ? select.removeAttribute(name) : select.setAttribute(name, saved);
      delete select.dataset.filterEnhanced;
    });
  });
  listen(doc, 'pointerdown', event => { if (active && !active.element.contains(event.target)) active.close(); });
  return () => { active?.close(); releases.forEach(release => release()); adapters.forEach(remove => remove()); };
}
