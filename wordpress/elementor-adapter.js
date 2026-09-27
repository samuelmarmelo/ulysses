(function () {
  'use strict';
  const scopeSelector = '.ulysses-native';
  const initializedMenus = new WeakSet();
  const initializedHeaders = new WeakSet();
  const allowedAttributes = /^(aria-|role$|title$|data-origin-tag$)/;
  function safely(label, fn) {
    try { fn(); } catch (error) { console.warn('[Ulysses] ' + label, error); }
  }
  function sourceClasses(wrapper) {
    return Array.from(wrapper.classList).filter(function (name) {
      return name !== 'ulysses-native' && !/^(elementor-|e-)/.test(name);
    });
  }
  function transfer(wrapper, target) {
    if (target.id && target.id === wrapper.id) target.removeAttribute('id');
    sourceClasses(wrapper).forEach(function (name) {
      target.classList.add(name);
      wrapper.classList.remove(name);
    });
    Array.from(wrapper.attributes).forEach(function (attribute) {
      if (allowedAttributes.test(attribute.name)) {
        target.setAttribute(attribute.name, attribute.value);
        if (attribute.name !== 'data-origin-tag') wrapper.removeAttribute(attribute.name);
      }
    });
    // IDs on the wrapper are valid fragment targets. Keep Elementor data-id,
    // custom anchor IDs and editor handles stable rather than duplicating IDs.
    target.setAttribute('data-ulysses-adapted-content', '');
    wrapper.setAttribute('data-ulysses-transparent', '');
  }
  function makeButton(anchor) {
    if (anchor.tagName === 'BUTTON') return anchor;
    const button = document.createElement('button');
    Array.from(anchor.attributes).forEach(function (attribute) {
      if (!['href', 'target', 'rel'].includes(attribute.name)) {
        button.setAttribute(attribute.name, attribute.value);
      }
    });
    button.type = 'button';
    while (anchor.firstChild) button.appendChild(anchor.firstChild);
    anchor.replaceWith(button);
    return button;
  }
  function adaptWidget(wrapper) {
    if (wrapper.matches('.elementor-widget-nav-menu')) {
      const nav = wrapper.querySelector('.elementor-nav-menu--main');
      if (!nav) return;
      nav.classList.add('atlas-nav');
      nav.querySelectorAll('li').forEach(function (item) {
        const link = item.querySelector(':scope > a');
        if (!link) return;
        Array.from(item.classList).filter(function (name) { return /^(atlas-|ulog-)/.test(name); }).forEach(function (name) { link.classList.add(name); item.classList.remove(name); });
      });
      wrapper.setAttribute('data-ulysses-transparent', '');
      return;
    }
    if (wrapper.matches('.elementor-widget-loop-grid')) {
      wrapper.setAttribute('data-ulysses-loop', '');
      return;
    }
    if (wrapper.dataset.ulyssesAdapter === 'done') return;
    const origin = wrapper.getAttribute('data-origin-tag') || '';
    let target;
    if (wrapper.matches('.elementor-widget-heading')) target = wrapper.querySelector('.elementor-heading-title');
    else if (wrapper.matches('.elementor-widget-image')) target = wrapper.querySelector('img');
    else if (wrapper.matches('.elementor-widget-button')) target = wrapper.querySelector('.elementor-button');
    else if (wrapper.matches('.elementor-widget-text-editor')) {
      // Converter retains the complete original element including all classes.
      target = wrapper.querySelector('.elementor-widget-container > :first-child');
      if (!target) target = wrapper.firstElementChild;
    } else if (wrapper.matches('.elementor-widget-html')) target = wrapper.querySelector('iframe,svg');
    else if (wrapper.matches('.elementor-widget-divider')) target = wrapper.querySelector('.elementor-divider');
    if (!target) return;
    if (origin === 'button') target = makeButton(target);
    transfer(wrapper, target);
    wrapper.dataset.ulyssesAdapter = 'done';
  }
  function containerSemantics(container) {
    const origin = container.getAttribute('data-origin-tag');
    if (!origin || container.tagName.toLowerCase() === origin) return;
    // Avoid replacing initialized Elementor container nodes and losing handles.
    if (origin === 'ul' || origin === 'ol') container.setAttribute('role', 'list');
    else if (origin === 'li') container.setAttribute('role', 'listitem');
    else if (origin === 'figure') container.setAttribute('role', 'figure');
    // dl is deliberately not given a made-up ARIA role. Its dt/dd text remains.
  }
  function initNavigation(root) {
    root.querySelectorAll('.atlas-header').forEach(function (header) {
      if (!initializedHeaders.has(header)) {
        const update = function () { header.classList.toggle('is-condensed', window.scrollY > 60); };
        window.addEventListener('scroll', update, {passive:true});
        update();
        initializedHeaders.add(header);
      }
      const toggle = header.querySelector('button.atlas-menu');
      const nav = header.querySelector('.atlas-nav');
      if (!toggle || !nav || initializedMenus.has(toggle)) return;
      if (!nav.id) nav.id = 'primary-nav-' + (header.getAttribute('data-id') || 'ulysses');
      toggle.setAttribute('aria-controls', nav.id);
      toggle.setAttribute('aria-expanded', String(header.classList.contains('is-open')));
      const close = function () {
        header.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      };
      toggle.addEventListener('click', function () {
        const open = header.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(open));
      });
      nav.addEventListener('click', function (event) {
        if (event.target.closest('a')) close();
      });
      header.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { close(); toggle.focus(); }
      });
      // Source closes on Escape anywhere, not just while header has focus.
      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') close();
      });
      initializedMenus.add(toggle);
    });
  }
  function run() {
    safely('native widgets', function () {
      document.querySelectorAll(scopeSelector + '.elementor-widget').forEach(function (wrapper) {
        safely('widget', function () { adaptWidget(wrapper); });
      });
    });
    safely('container semantics', function () {
      document.querySelectorAll(scopeSelector + '.e-con').forEach(containerSemantics);
    });
    safely('navigation', function () { initNavigation(document); });
    safely('optional specifications', function () {
      document.querySelectorAll('.ulysses-spec-row').forEach(function (row) {
        const value = row.querySelector('.ulysses-spec-value');
        row.hidden = !value || !value.textContent.trim();
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, {once:true});
  else run();
  let hookRegistered = false;
  function registerHook() {
    if (hookRegistered || !window.elementorFrontend || !window.elementorFrontend.hooks) return;
    window.elementorFrontend.hooks.addAction('frontend/element_ready/global', run);
    hookRegistered = true;
  }
  window.addEventListener('elementor/frontend/init', function () { registerHook(); run(); });
  if (window.jQuery) window.jQuery(window).on('elementor/frontend/init.ulyssesNative', function () { registerHook(); run(); });
  registerHook();
})();
