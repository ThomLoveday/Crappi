/* @ds-bundle: {"format":4,"namespace":"Crappi","components":[{"name":"Button"},{"name":"TextField"},{"name":"Select"},{"name":"Choice"},{"name":"ChoiceGroup"},{"name":"Card"},{"name":"ImagePlaceholder"},{"name":"TextLines"},{"name":"NavBar"},{"name":"Tabs"},{"name":"Table"},{"name":"Dialog"},{"name":"Tag"},{"name":"Avatar"},{"name":"Annotation"},{"name":"StepMarker"},{"name":"Arrow"},{"name":"Stepper"},{"name":"Icon"},{"name":"SideNav"},{"name":"Breadcrumbs"},{"name":"PageHeader"},{"name":"SidePanel"},{"name":"BrowserFrame"},{"name":"FilterBar"},{"name":"Pagination"},{"name":"Details"},{"name":"EmptyState"},{"name":"ActionMenu"}]} */
(function () {
  var R = window.React;
  var h = R.createElement;

  /* The roughening filters every sketched outline uses. Injected once, lazily,
     the first time any component renders. */
  function ensureDefs() {
    if (typeof document === 'undefined' || document.getElementById('lf-defs') || !document.body) return;
    var d = document.createElement('div');
    d.id = 'lf-defs';
    d.setAttribute('aria-hidden', 'true');
    d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
    /* Pencil: a fine grain mask gives outlines and fills a graphite texture.
       Lines and arrows also get a very gentle bend so they never look ruled. */
    var grain = '<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="8" result="g"/>' +
      '<feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.6 0 0 0 0.62" result="m"/>' +
      '<feComposite in="b" in2="m" operator="in"/>';
    d.innerHTML =
      '<svg width="0" height="0" focusable="false">' +
      '<filter id="lf-rough" x="0" y="0" width="100%" height="100%">' +
      '<feOffset in="SourceGraphic" dx="0" dy="0" result="b"/>' +
      grain + '</filter>' +
      '<filter id="lf-rough-line" x="-2%" y="-60%" width="104%" height="220%">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.01" numOctaves="1" seed="5" result="w"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="w" scale="2" xChannelSelector="R" yChannelSelector="G" result="b"/>' +
      grain + '</filter>' +
      '</svg>';
    document.body.appendChild(d);
  }
  if (typeof document !== 'undefined') {
    if (document.body) ensureDefs();
    else document.addEventListener('DOMContentLoaded', ensureDefs);
  }

  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) if (arguments[i]) out.push(arguments[i]);
    return out.join(' ');
  }
  function omit(obj, keys) {
    var o = {};
    for (var k in obj) if (Object.prototype.hasOwnProperty.call(obj, k) && keys.indexOf(k) < 0) o[k] = obj[k];
    return o;
  }
  var FOCUSABLE = 'button:not([disabled]),[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  function hidden(text) { return h('span', { className: 'lf-visually-hidden' }, text); }
  function CloseButton(p) {
    return h('button', { type: 'button', className: 'lf-dialog-close', 'aria-label': p.label || 'Close', onClick: p.onClick },
      h('svg', { width: 18, height: 18, viewBox: '0 0 18 18', 'aria-hidden': true },
        h('path', { d: 'M3 3.5 L15 14.5' }), h('path', { d: 'M15 3 L3.5 15' })));
  }
  var uid = 0;
  function useId(given) {
    var ref = R.useRef(null);
    if (ref.current === null) ref.current = given || 'lf-' + (++uid);
    return ref.current;
  }
  /* A gently wavy horizontal stroke, as a path across a 0..w box at mid-height y. */
  function wave(w, y, amp, seed) {
    var d = 'M2 ' + y, step = 18, i = 0;
    for (var x = 2 + step; x < w - 2; x += step) {
      i++;
      var dy = ((i * 7 + seed * 3) % 5 - 2) * amp * 0.5;
      d += ' Q' + (x - step / 2) + ' ' + (y + dy) + ' ' + x + ' ' + y;
    }
    return d + ' L' + (w - 2) + ' ' + y;
  }

  /* ---------- Button ---------- */
  function Button(p) {
    ensureDefs();
    var rest = omit(p, ['variant', 'size', 'className', 'children', 'type', 'icon']);
    var v = p.variant || 'secondary';
    var only = p.icon && (p.children == null || p.children === '');
    return h('button', Object.assign({ type: p.type || 'button' }, rest, {
      className: cx('lf-btn', 'lf-sketch', 'lf-btn-' + v, p.size === 'sm' && 'lf-btn-sm', only && 'lf-btn-icon', p.className)
    }), p.icon ? h(Icon, { name: p.icon, size: p.size === 'sm' ? 18 : 20 }) : null, p.children);
  }

  /* ---------- TextField ---------- */
  function TextField(p) {
    ensureDefs();
    var id = useId(p.id);
    var rest = omit(p, ['label', 'hint', 'error', 'multiline', 'className', 'id', 'rows', 'icon']);
    var hint = p.error || p.hint;
    var ctrl = p.multiline
      ? h('textarea', Object.assign({ id: id, rows: p.rows || 3, 'aria-invalid': p.error ? true : undefined, 'aria-describedby': hint ? id + '-hint' : undefined }, rest))
      : h('input', Object.assign({ id: id, type: 'text', 'aria-invalid': p.error ? true : undefined, 'aria-describedby': hint ? id + '-hint' : undefined }, rest));
    return h('div', { className: cx('lf-field', p.error && 'lf-field-error', p.className) },
      p.label ? h('label', { className: 'lf-label', htmlFor: id }, p.label) : null,
      h('div', { className: cx('lf-control', 'lf-sketch', p.multiline && 'lf-control-multi') }, p.icon ? h(Icon, { name: p.icon, size: 20, className: 'lf-control-icon' }) : null, ctrl),
      hint ? h('span', { className: 'lf-hint', id: id + '-hint' }, hint) : null);
  }

  /* ---------- Select ---------- */
  function Select(p) {
    ensureDefs();
    var id = useId(p.id);
    var rest = omit(p, ['label', 'hint', 'error', 'options', 'placeholder', 'className', 'id']);
    var hint = p.error || p.hint;
    var opts = (p.options || []).map(function (o) {
      var v = typeof o === 'string' ? o : o.value, l = typeof o === 'string' ? o : (o.label || o.value);
      return h('option', { key: v, value: v }, l);
    });
    if (p.placeholder) opts.unshift(h('option', { key: '__ph', value: '', disabled: true }, p.placeholder));
    var sel = h('select', Object.assign({ id: id, 'aria-invalid': p.error ? true : undefined, 'aria-describedby': hint ? id + '-hint' : undefined, defaultValue: p.value === undefined && p.defaultValue === undefined && p.placeholder ? '' : undefined }, rest), opts);
    return h('div', { className: cx('lf-field', p.error && 'lf-field-error', p.className) },
      p.label ? h('label', { className: 'lf-label', htmlFor: id }, p.label) : null,
      h('div', { className: 'lf-control lf-sketch' }, sel,
        h('svg', { className: 'lf-caret', viewBox: '0 0 14 10', 'aria-hidden': true },
          h('path', { d: 'M1.5 2.5 L7 8 L12.5 1.5', fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' }))),
      hint ? h('span', { className: 'lf-hint', id: id + '-hint' }, hint) : null);
  }

  /* ---------- Choice ---------- */
  function Choice(p) {
    ensureDefs();
    var rest = omit(p, ['label', 'type', 'className', 'children']);
    return h('label', { className: cx('lf-choice', p.className) },
      h('input', Object.assign({ type: p.type === 'radio' ? 'radio' : 'checkbox' }, rest)),
      h('span', null, p.label || p.children));
  }


  /* ---------- ChoiceGroup ---------- */
  /* A checkbox or radio question laid out exactly like TextField and Select:
     question label, then the answers, then the hint or error. */
  function ChoiceGroup(p) {
    ensureDefs();
    var id = useId(p.id);
    var type = p.type === 'radio' ? 'radio' : 'checkbox';
    var hint = p.error || p.hint;
    var val = p.defaultValue;
    var opts = (p.options || []).map(function (o, i) {
      var v = typeof o === 'string' ? o : o.value, l = typeof o === 'string' ? o : (o.label || o.value);
      var checked = Array.isArray(val) ? val.indexOf(v) >= 0 : val === v;
      return h(Choice, {
        key: v, type: type, name: p.name || id, value: v, label: l,
        defaultChecked: checked || undefined, disabled: (typeof o !== 'string' && o.disabled) || p.disabled || undefined,
        onChange: p.onChange
      });
    });
    return h('fieldset', {
      className: cx('lf-field', 'lf-fieldset', p.error && 'lf-field-error', p.className),
      'aria-describedby': hint ? id + '-hint' : undefined, 'aria-invalid': p.error ? true : undefined
    },
      p.label ? h('legend', { className: 'lf-label' }, p.label) : null,
      h('div', { className: cx('lf-options', p.inline && 'lf-options-inline'), role: type === 'radio' ? 'radiogroup' : 'group' }, opts),
      hint ? h('span', { className: 'lf-hint', id: id + '-hint' }, hint) : null);
  }

  /* ---------- Card ---------- */
  function Card(p) {
    ensureDefs();
    var rest = omit(p, ['title', 'footer', 'className', 'children', 'style', 'width']);
    var style = Object.assign({}, p.style || {}, p.width ? { width: p.width } : {});
    return h('div', Object.assign({}, rest, { className: cx('lf-card', 'lf-sketch', p.className), style: style }),
      p.title ? h('h3', { className: 'lf-card-title' }, p.title) : null,
      p.children,
      p.footer ? h('div', { className: 'lf-card-footer' }, p.footer) : null);
  }

  /* ---------- ImagePlaceholder ---------- */
  function ImagePlaceholder(p) {
    ensureDefs();
    var w = p.width || '100%', ht = p.height || 160;
    return h('div', {
      className: cx('lf-img', 'lf-sketch', 'lf-quiet', p.className),
      style: Object.assign({ width: w, height: ht }, p.style || {}),
      role: 'img', 'aria-label': p.label ? 'Image placeholder: ' + p.label : 'Image placeholder'
    },
      h('svg', { className: 'lf-img-x', viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': true },
        h('path', { d: 'M2 3 L98 97' }), h('path', { d: 'M98 2 L3 98' })),
      p.label ? h('span', { className: 'lf-img-label', 'aria-hidden': true }, p.label) : null);
  }

  /* ---------- TextLines ---------- */
  var LINE_WIDTHS = [100, 94, 97, 88, 100, 91, 96];
  function TextLines(p) {
    ensureDefs();
    var n = p.lines || 3;
    var widths = p.widths || [];
    var rows = [];
    for (var i = 0; i < n; i++) {
      var pct = widths[i] != null ? widths[i] : (i === n - 1 && n > 1 ? 58 : LINE_WIDTHS[i % LINE_WIDTHS.length]);
      rows.push(h('svg', { key: i, viewBox: '0 0 200 10', preserveAspectRatio: 'none', style: { width: pct + '%' } },
        h('path', { d: wave(200, 5, 3, i + (p.seed || 0)) })));
    }
    return h('div', {
      className: cx('lf-lines', p.heading && 'lf-lines-heading', p.className),
      role: 'img', 'aria-label': p.heading ? 'Placeholder heading' : 'Placeholder text, ' + n + ' lines',
      style: p.width ? { width: p.width } : undefined
    }, rows);
  }

  /* ---------- NavBar ---------- */
  function NavBar(p) {
    ensureDefs();
    var items = p.items || [];
    return h('nav', { className: cx('lf-nav', 'lf-sketch', p.className), 'aria-label': p.ariaLabel || 'Main' },
      h('span', { className: 'lf-nav-brand' },
        h('span', { className: 'lf-nav-logo lf-sketch', 'aria-hidden': true }),
        p.brand || 'Product'),
      h('ul', { className: 'lf-nav-items' }, items.map(function (it) {
        var label = typeof it === 'string' ? it : it.label;
        return h('li', { key: label },
          h('a', { href: '#', 'aria-current': label === p.active ? 'page' : undefined, onClick: function (e) { e.preventDefault(); if (p.onNavigate) p.onNavigate(label); } }, label));
      })),
      p.actions ? h('div', { className: 'lf-nav-actions' }, p.actions) : null);
  }

  /* ---------- Tabs ---------- */
  function Tabs(p) {
    ensureDefs();
    var items = p.items || [];
    var first = items.length ? (typeof items[0] === 'string' ? items[0] : items[0].label) : null;
    var st = R.useState(p.defaultActive || first);
    var active = p.active !== undefined ? p.active : st[0];
    var base = useId();
    function pick(l) { st[1](l); if (p.onChange) p.onChange(l); }
    var current = null;
    var tabs = items.map(function (it, i) {
      var label = typeof it === 'string' ? it : it.label;
      var sel = label === active;
      if (sel && typeof it !== 'string') current = it.content;
      return h('button', {
        key: label, role: 'tab', id: base + '-t' + i, className: 'lf-tab', 'aria-selected': sel, tabIndex: sel ? 0 : -1,
        'aria-controls': sel && typeof it !== 'string' ? base + '-panel' : undefined,
        onClick: function () { pick(label); },
        onKeyDown: function (e) {
          if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
          var j = (i + (e.key === 'ArrowRight' ? 1 : items.length - 1)) % items.length;
          var nx = items[j]; pick(typeof nx === 'string' ? nx : nx.label);
          var el = document.getElementById(base + '-t' + j); if (el) el.focus();
        }
      }, label, sel ? h('svg', { className: 'lf-tab-mark', viewBox: '0 0 100 9', preserveAspectRatio: 'none', 'aria-hidden': true },
        h('path', { d: 'M2 5 Q 25 2 50 5 T 98 4' })) : null);
    });
    return h('div', { className: p.className },
      h('div', { className: 'lf-tabs', role: 'tablist' }, tabs),
      current != null ? h('div', { className: 'lf-tabpanel', role: 'tabpanel', id: base + '-panel', tabIndex: 0,
        'aria-labelledby': base + '-t' + items.map(function (it) { return typeof it === 'string' ? it : it.label; }).indexOf(active) }, current) : null);
  }

  /* ---------- Dialog ---------- */
  function Dialog(p) {
    ensureDefs();
    var id = useId();
    var ref = R.useRef(null);
    var modal = p.modal !== false;
    R.useEffect(function () {
      if (!modal || p.autoFocus === false || !ref.current) return;
      var first = ref.current.querySelector('.lf-dialog-body ' + FOCUSABLE.split(',').join(',.lf-dialog-body ')) ||
        ref.current.querySelector('.lf-dialog-actions button') || ref.current;
      first.focus({ preventScroll: true });
    }, []);
    function onKeyDown(e) {
      if (e.key === 'Escape' && p.onClose) { e.stopPropagation(); p.onClose(); return; }
      if (e.key !== 'Tab' || !modal || !ref.current) return;
      var els = ref.current.querySelectorAll(FOCUSABLE);
      if (!els.length) return;
      var first = els[0], last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    return h('div', {
      ref: ref, className: cx('lf-dialog', 'lf-sketch', p.className), role: p.alert ? 'alertdialog' : 'dialog',
      'aria-modal': modal ? true : undefined, 'aria-labelledby': id, tabIndex: -1, onKeyDown: onKeyDown,
      style: p.width ? { maxWidth: p.width } : undefined
    },
      h('div', { className: 'lf-dialog-head' },
        h('h2', { className: 'lf-dialog-title', id: id }, p.title),
        p.onClose !== null ? h(CloseButton, { onClick: p.onClose }) : null),
      h('div', { className: 'lf-dialog-body' }, p.children),
      p.actions ? h('div', { className: 'lf-dialog-actions' }, p.actions) : null);
  }

  /* ---------- Tag ---------- */
  function Tag(p) {
    ensureDefs();
    return h('span', { className: cx('lf-tag', 'lf-sketch', p.variant && p.variant !== 'soft' && 'lf-tag-' + p.variant, p.className) }, p.children);
  }

  /* ---------- Avatar ---------- */
  function Avatar(p) {
    ensureDefs();
    var s = p.size || 40;
    var inner = p.initials
      ? h('span', { style: { fontSize: Math.round(s * 0.42), lineHeight: 1 } }, p.initials)
      : h('svg', { width: s * 0.6, height: s * 0.6, viewBox: '0 0 24 24', 'aria-hidden': true },
        h('circle', { cx: 12, cy: 8.5, r: 4.2 }), h('path', { d: 'M4 21 C5 15.5 19 15.5 20 21' }));
    return h('span', {
      className: cx('lf-avatar', 'lf-sketch', p.className), style: { width: s, height: s },
      role: 'img', 'aria-label': p.label || (p.initials ? 'Avatar ' + p.initials : 'Avatar')
    }, inner);
  }

  /* ---------- StepMarker ---------- */
  function StepMarker(p) {
    ensureDefs();
    return h('span', { className: cx('lf-step', p.variant === 'outline' && 'lf-step-outline', p.className) },
      h('span', { className: 'lf-step-n lf-sketch' }, hidden('Step '), p.n, p.label ? hidden(': ') : null),
      p.label ? h('span', null, p.label) : null);
  }

  /* ---------- Annotation ---------- */
  function Annotation(p) {
    ensureDefs();
    return h('div', {
      role: 'note',
      className: cx('lf-note', 'lf-sketch', p.tilt === 'right' && 'lf-note-tilt-right', p.tilt === 'none' && 'lf-note-flat', p.className),
      style: p.width ? { maxWidth: p.width } : undefined
    }, hidden('Annotation' + (p.n != null ? '' : ': ')), p.n != null ? h(StepMarker, { n: p.n }) : null, p.n != null ? hidden(': ') : null, p.children);
  }

  /* ---------- Arrow ---------- */
  function Arrow(p) {
    ensureDefs();
    var dir = p.direction || 'right';
    var L = p.length || 120;
    var vert = dir === 'down' || dir === 'up';
    var flip = dir === 'left' || dir === 'up';
    function P(x, y) { if (flip) x = L - x; return vert ? (y + ' ' + x) : (x + ' ' + y); }
    var shaft = 'M' + P(4, 12) + ' C' + P(L * 0.35, 7) + ' ' + P(L * 0.62, 17) + ' ' + P(L - 5, 12);
    var head = 'M' + P(L - 17, 4.5) + ' L' + P(L - 5, 12) + ' L' + P(L - 16, 19.5);
    var svg = h('svg', { width: vert ? 24 : L, height: vert ? L : 24, viewBox: vert ? '0 0 24 ' + L : '0 0 ' + L + ' 24', 'aria-hidden': true },
      h('path', { className: 'lf-arrow-shaft', d: shaft }), h('path', { d: head }));
    return h('span', { className: cx('lf-arrow', vert && 'lf-arrow-v', p.dashed && 'lf-arrow-dashed', p.className) },
      flip && p.label ? h('span', { className: 'lf-arrow-label' }, p.label) : null,
      svg,
      !flip && p.label ? h('span', { className: 'lf-arrow-label' }, p.label) : null);
  }


  /* ---------- Icon ---------- */
  /* 24px grid, 1.75 pencil line. Strings are path data; {c:[cx,cy,r]} a circle; f:1 filled. */
  var ICONS = {
    search: ['M15 15 L20.5 20.5', { c: [10.5, 10.5, 6] }],
    bell: ['M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z', 'M10 20.5a2 2 0 0 0 4 0'],
    menu: ['M4 7h16', 'M4 12h16', 'M4 17h16'],
    more: [{ c: [6, 12, 1.4], f: 1 }, { c: [12, 12, 1.4], f: 1 }, { c: [18, 12, 1.4], f: 1 }],
    user: ['M4.5 20.5c1-4.5 14-4.5 15 0', { c: [12, 8.5, 4] }],
    users: ['M3 19.5c.8-3.8 11.2-3.8 12 0', 'M15.5 13.5c2.8-.3 5 1 5.5 4', { c: [9, 9, 3.5] }, { c: [16.5, 8, 2.8] }],
    settings: ['M4 7h9', 'M17 7h3', 'M4 17h3', 'M11 17h9', { c: [15, 7, 2] }, { c: [9, 17, 2] }],
    home: ['M4 11 L12 4 L20 11', 'M6 9.5V20h12V9.5', 'M10 20v-5h4v5'],
    close: ['M6 6l12 12', 'M18 6L6 18'],
    check: ['M5 12.5l4.5 4.5L19 7'],
    plus: ['M12 5v14', 'M5 12h14'],
    minus: ['M5 12h14'],
    edit: ['M4 20l1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L8 18.5z', 'M13.5 7l3 3'],
    trash: ['M5 7h14', 'M9 7V4.5h6V7', 'M7 7l1 13h8l1-13', 'M10.5 11v5.5', 'M13.5 11v5.5'],
    filter: ['M4 5h16l-6 7.5V19l-4 1.5v-8z'],
    calendar: ['M5.5 5.5h13a1.5 1.5 0 0 1 1.5 1.5v11.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5V7a1.5 1.5 0 0 1 1.5-1.5z', 'M4 10h16', 'M8.5 3.5v4', 'M15.5 3.5v4'],
    clock: ['M12 7.5V12l3 2', { c: [12, 12, 8] }],
    mail: ['M5 6h14a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 18H5a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 5 6z', 'M4 7.5l8 6 8-6'],
    message: ['M4 5.5h16v10H9.5L5 19.5v-4H4z'],
    phone: ['M6.5 4h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 6a2 2 0 0 1 2-2z'],
    send: ['M20.5 3.5L10 14', 'M20.5 3.5L14 20.5l-4-6.5-6.5-4z'],
    attach: ['M19 11.5l-7 7a4.5 4.5 0 0 1-6.5-6.5l7.5-7.5a3 3 0 0 1 4.3 4.3L10 16.2a1.5 1.5 0 0 1-2.1-2.1L14.5 7.5'],
    link: ['M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.2 1.2', 'M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.2-1.2'],
    external: ['M14 4.5h5.5V10', 'M19.5 4.5L11 13', 'M17 14v5.5H4.5V7H10'],
    upload: ['M12 15V4', 'M7.5 8.5L12 4l4.5 4.5', 'M4.5 15v4.5h15V15'],
    download: ['M12 4v10.5', 'M7.5 10L12 14.5 16.5 10', 'M4.5 15v4.5h15V15'],
    file: ['M6 3.5h8l4.5 4.5v12.5H6z', 'M14 3.5V8h4.5'],
    folder: ['M3.5 6.5h6l2 2h9v10.5h-17z'],
    lock: ['M7 11h10a1.5 1.5 0 0 1 1.5 1.5v6A1.5 1.5 0 0 1 17 20H7a1.5 1.5 0 0 1-1.5-1.5v-6A1.5 1.5 0 0 1 7 11z', 'M8.5 11V8a3.5 3.5 0 0 1 7 0v3'],
    view: ['M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12z', { c: [12, 12, 2.8] }],
    location: ['M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z', { c: [12, 10, 2.3] }],
    star: ['M12 3.8l2.5 5.4 5.8.6-4.4 3.9 1.3 5.8L12 16.5l-5.2 3 1.3-5.8-4.4-3.9 5.8-.6z'],
    info: ['M12 11v5.5', { c: [12, 12, 8.5] }, { c: [12, 7.8, 0.9], f: 1 }],
    alert: ['M12 4L21 19.5H3z', 'M12 10v4.5', { c: [12, 17.2, 0.9], f: 1 }],
    help: ['M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.6v.6', { c: [12, 12, 8.5] }, { c: [12, 16.8, 0.9], f: 1 }],
    back: ['M19 12H5', 'M10.5 6.5L5 12l5.5 5.5'],
    'chevron-left': ['M14.5 6l-6 6 6 6'],
    'chevron-right': ['M9.5 6l6 6-6 6'],
    'chevron-down': ['M6 9.5l6 6 6-6'],
    'chevron-up': ['M6 14.5l6-6 6 6'],
    sort: ['M8 9.5l4-4 4 4', 'M8 14.5l4 4 4-4']
  };
  function Icon(p) {
    ensureDefs();
    var parts = ICONS[p.name] || ICONS.help;
    var s = p.size || 24;
    return h('svg', {
      className: cx('lf-icon', p.className), width: s, height: s, viewBox: '0 0 24 24',
      fill: 'none', stroke: 'currentColor', strokeWidth: p.weight || 1.75, strokeLinecap: 'round', strokeLinejoin: 'round',
      role: p.label ? 'img' : undefined, 'aria-label': p.label || undefined, 'aria-hidden': p.label ? undefined : true, focusable: 'false'
    }, parts.map(function (d, i) {
      if (typeof d === 'string') return h('path', { key: i, d: d });
      return h('circle', { key: i, cx: d.c[0], cy: d.c[1], r: d.c[2], fill: d.f ? 'currentColor' : 'none', stroke: d.f ? 'none' : undefined });
    }));
  }
  Icon.names = Object.keys(ICONS);

  /* ---------- Stepper ---------- */
  function Stepper(p) {
    ensureDefs();
    var steps = p.steps || [];
    var cur = p.current || 1;
    var vert = p.orientation === 'vertical';
    return h('ol', { className: cx('lf-stepper', vert && 'lf-stepper-v', p.className), 'aria-label': p.ariaLabel || 'Progress' },
      steps.map(function (st, i) {
        var n = i + 1, label = typeof st === 'string' ? st : st.label, hint = typeof st === 'string' ? null : st.hint;
        var state = n < cur ? 'done' : n === cur ? 'current' : 'todo';
        return h('li', { key: i, className: 'lf-stepper-step is-' + state, 'aria-current': state === 'current' ? 'step' : undefined },
          h('span', { className: 'lf-stepper-dot lf-sketch' },
            state === 'done' ? h(Icon, { name: 'check', size: 18, weight: 2.2 }) : n),
          h('span', { className: 'lf-stepper-text' },
            h('span', { className: 'lf-stepper-label' }, label,
              h('span', { className: 'lf-visually-hidden' }, state === 'done' ? ' (done)' : state === 'current' ? ' (current step)' : '')),
            hint ? h('span', { className: 'lf-stepper-hint' }, hint) : null));
      }));
  }


  /* =================== App structure =================== */

  /* ---------- SideNav ---------- */
  function SideNav(p) {
    ensureDefs();
    var collapsed = !!p.collapsed;
    var sections = p.sections || (p.items ? [{ items: p.items }] : []);
    return h('nav', {
      className: cx('lf-sidenav', 'lf-sketch', collapsed && 'lf-sidenav-collapsed', p.className),
      'aria-label': p.ariaLabel || 'Main', style: p.height ? { height: p.height } : undefined
    },
      h('div', { className: 'lf-sidenav-brand' },
        h('span', { className: 'lf-nav-logo lf-sketch', 'aria-hidden': true }),
        collapsed ? hidden(p.brand || 'Product') : (p.brand || 'Product')),
      sections.map(function (sec, si) {
        return h('div', { key: si, className: 'lf-sidenav-section' },
          sec.title ? (collapsed ? hidden(sec.title) : h('div', { className: 'lf-sidenav-title' }, sec.title)) : null,
          h('ul', null, (sec.items || []).map(function (it) {
            var label = typeof it === 'string' ? it : it.label;
            var icon = typeof it === 'string' ? null : it.icon;
            var count = typeof it === 'string' ? null : it.count;
            var cur = label === p.active;
            return h('li', { key: label },
              h('a', {
                href: '#', className: cx('lf-sidenav-item', cur && 'is-active lf-sketch'), 'aria-current': cur ? 'page' : undefined,
                title: collapsed ? label : undefined,
                onClick: function (e) { e.preventDefault(); if (p.onNavigate) p.onNavigate(label); }
              },
                icon ? h(Icon, { name: icon, size: 22 }) : (collapsed ? h('span', { className: 'lf-sidenav-initial', 'aria-hidden': true }, label.charAt(0)) : null),
                collapsed ? hidden(label + (count != null ? ', ' + count : '')) : h('span', { className: 'lf-sidenav-label' }, label),
                count != null && !collapsed ? h('span', { className: 'lf-sidenav-count' }, count) : null));
          })));
      }),
      p.footer ? h('div', { className: 'lf-sidenav-footer' }, p.footer) : null);
  }

  /* ---------- Breadcrumbs ---------- */
  function Breadcrumbs(p) {
    var items = p.items || [];
    return h('nav', { className: cx('lf-crumbs', p.className), 'aria-label': 'Breadcrumb' },
      h('ol', null, items.map(function (it, i) {
        var last = i === items.length - 1;
        return h('li', { key: i },
          last ? h('span', { 'aria-current': 'page' }, it)
            : h('a', { href: '#', onClick: function (e) { e.preventDefault(); if (p.onNavigate) p.onNavigate(it); } }, it),
          last ? null : h(Icon, { name: 'chevron-right', size: 16, className: 'lf-crumbs-sep' }));
      })));
  }

  /* ---------- PageHeader ---------- */
  function PageHeader(p) {
    return h('header', { className: cx('lf-pagehead', p.className) },
      p.breadcrumbs ? h(Breadcrumbs, { items: p.breadcrumbs, onNavigate: p.onNavigate }) : null,
      h('div', { className: 'lf-pagehead-row' },
        h('div', { className: 'lf-pagehead-text' },
          h('div', { className: 'lf-pagehead-titlerow' },
            h('h1', { className: 'lf-pagehead-title' }, p.title),
            p.tags ? h('span', { className: 'lf-pagehead-tags' }, p.tags) : null),
          p.description ? h('p', { className: 'lf-pagehead-desc' }, p.description) : null),
        p.actions ? h('div', { className: 'lf-pagehead-actions' }, p.actions) : null));
  }

  /* ---------- SidePanel ---------- */
  function SidePanel(p) {
    ensureDefs();
    var id = useId();
    function onKeyDown(e) { if (e.key === 'Escape' && p.onClose) { e.stopPropagation(); p.onClose(); } }
    return h('section', {
      className: cx('lf-panel', 'lf-sketch', p.className), 'aria-labelledby': id, onKeyDown: onKeyDown,
      style: Object.assign({ width: p.width || 420 }, p.height ? { height: p.height } : {})
    },
      h('div', { className: 'lf-panel-head' },
        h('div', { className: 'lf-panel-headtext' },
          p.eyebrow ? h('div', { className: 'lf-panel-eyebrow' }, p.eyebrow) : null,
          h('h2', { className: 'lf-panel-title', id: id }, p.title)),
        p.onClose !== null ? h(CloseButton, { label: 'Close panel', onClick: p.onClose }) : null),
      h('div', { className: 'lf-panel-body' }, p.children),
      p.actions ? h('div', { className: 'lf-panel-actions' }, p.actions) : null);
  }

  /* ---------- BrowserFrame ---------- */
  function BrowserFrame(p) {
    ensureDefs();
    return h('div', { className: cx('lf-browser', 'lf-sketch', p.className), style: { width: p.width || '100%' } },
      h('div', { className: 'lf-browser-bar', 'aria-hidden': true },
        h('span', { className: 'lf-browser-dots' }, h('i'), h('i'), h('i')),
        h('span', { className: 'lf-browser-url lf-sketch' }, p.url || 'app.example.com')),
      h('div', { className: 'lf-browser-body', style: p.height ? { height: p.height } : undefined }, p.children));
  }

  /* =================== Lists and records =================== */

  /* ---------- ActionMenu ---------- */
  function ActionMenu(p) {
    ensureDefs();
    var st = R.useState(!!p.defaultOpen);
    var open = p.open !== undefined ? p.open : st[0];
    var id = useId();
    var wrap = R.useRef(null);
    var byUser = R.useRef(false);
    function setOpen(v, refocus) {
      st[1](v); if (p.onOpenChange) p.onOpenChange(v);
      if (!v && refocus && wrap.current) { var t = wrap.current.querySelector('.lf-menu-trigger'); if (t) t.focus(); }
    }
    function items() { return wrap.current ? Array.prototype.slice.call(wrap.current.querySelectorAll('.lf-menu-item:not([disabled])')) : []; }
    R.useEffect(function () {
      if (!open) return;
      if (byUser.current) { var it = items(); if (it[0]) it[0].focus(); }
      function onDoc(e) { if (wrap.current && !wrap.current.contains(e.target)) setOpen(false); }
      document.addEventListener('mousedown', onDoc);
      return function () { document.removeEventListener('mousedown', onDoc); };
    }, [open]);
    function onMenuKey(e) {
      var list = items(), i = list.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); (list[(i + 1) % list.length] || list[0]).focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); (list[(i - 1 + list.length) % list.length] || list[0]).focus(); }
      else if (e.key === 'Home') { e.preventDefault(); list[0] && list[0].focus(); }
      else if (e.key === 'End') { e.preventDefault(); list[list.length - 1] && list[list.length - 1].focus(); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setOpen(false, true); }
      else if (e.key === 'Tab') { setOpen(false); }
    }
    var trigger = h(Button, {
      className: 'lf-menu-trigger', size: p.size || 'sm', variant: p.variant || (p.label ? 'secondary' : 'ghost'),
      icon: p.label ? p.icon : (p.icon || 'more'),
      'aria-haspopup': 'menu', 'aria-expanded': open, 'aria-controls': open ? id + '-m' : undefined,
      'aria-label': p.label ? undefined : (p.ariaLabel || 'More actions'),
      onClick: function () { byUser.current = true; setOpen(!open); },
      onKeyDown: function (e) { if (e.key === 'ArrowDown' && !open) { e.preventDefault(); byUser.current = true; setOpen(true); } }
    }, p.label ? [p.label, h(Icon, { key: 'c', name: 'chevron-down', size: 18 })] : null);
    var list = (p.items || []).map(function (it, i) {
      if (it.divider) return h('li', { key: 'd' + i, role: 'separator', className: 'lf-menu-sep' });
      return h('li', { key: it.label, role: 'none' },
        h('button', {
          type: 'button', role: 'menuitem', className: 'lf-menu-item', tabIndex: -1, disabled: it.disabled || undefined,
          onClick: function () { if (it.onSelect) it.onSelect(); if (p.onSelect) p.onSelect(it.label); setOpen(false, true); }
        }, it.icon ? h(Icon, { name: it.icon, size: 20 }) : h('span', { className: 'lf-menu-noicon', 'aria-hidden': true }), h('span', null, it.label)));
    });
    return h('span', { ref: wrap, className: cx('lf-menu-wrap', p.className) }, trigger,
      open ? h('ul', {
        className: cx('lf-menu', 'lf-sketch', p.align === 'right' && 'lf-menu-right'), role: 'menu', id: id + '-m',
        'aria-label': p.menuLabel || p.label || p.ariaLabel || 'More actions', onKeyDown: onMenuKey
      }, list) : null);
  }

  /* ---------- Pagination ---------- */
  function pageList(page, count) {
    if (count <= 7) { var all = []; for (var i = 1; i <= count; i++) all.push(i); return all; }
    var out = [1], lo = Math.max(2, page - 1), hi = Math.min(count - 1, page + 1);
    if (page <= 3) { lo = 2; hi = 4; } else if (page >= count - 2) { lo = count - 3; hi = count - 1; }
    if (lo > 2) out.push('…');
    for (var j = lo; j <= hi; j++) out.push(j);
    if (hi < count - 1) out.push('…');
    out.push(count);
    return out;
  }
  function Pagination(p) {
    ensureDefs();
    var st = R.useState(p.defaultPage || 1);
    var page = p.page !== undefined ? p.page : st[0];
    var count = p.pageCount || 1, size = p.pageSize || 10;
    function go(n) { if (n < 1 || n > count) return; st[1](n); if (p.onChange) p.onChange(n); }
    var info = null;
    if (p.total != null) {
      var start = (page - 1) * size + 1, end = Math.min(page * size, p.total);
      info = 'Showing ' + start + '–' + end + ' of ' + p.total + (p.itemLabel ? ' ' + p.itemLabel : '');
    }
    return h('nav', { className: cx('lf-pager', p.className), 'aria-label': p.ariaLabel || 'Pagination' },
      info ? h('span', { className: 'lf-pager-info' }, info) : h('span'),
      h('div', { className: 'lf-pager-pages' },
        h(Button, { size: 'sm', variant: 'ghost', icon: 'chevron-left', 'aria-label': 'Previous page', disabled: page <= 1, onClick: function () { go(page - 1); } }),
        pageList(page, count).map(function (n, i) {
          if (n === '…') return h('span', { key: 'e' + i, className: 'lf-pager-gap', 'aria-hidden': true }, '…');
          var cur = n === page;
          return h('button', {
            key: n, type: 'button', className: cx('lf-pager-page', cur && 'is-current lf-sketch'),
            'aria-current': cur ? 'page' : undefined, 'aria-label': 'Page ' + n, onClick: function () { go(n); }
          }, n);
        }),
        h(Button, { size: 'sm', variant: 'ghost', icon: 'chevron-right', 'aria-label': 'Next page', disabled: page >= count, onClick: function () { go(page + 1); } })));
  }

  /* ---------- Table ---------- */
  function textOf(node) {
    if (node == null || typeof node === 'boolean') return '';
    if (typeof node === 'string' || typeof node === 'number') return String(node);
    if (Array.isArray(node)) return node.map(textOf).join(' ');
    return node.props ? textOf(node.props.children) : '';
  }
  function Table(p) {
    ensureDefs();
    var cols = (p.columns || []).map(function (c) { return typeof c === 'string' ? { label: c } : c; });
    var rows = p.rows || [];
    var selectable = !!p.selectable;
    var st = R.useState(p.defaultSelectedRows || []);
    var sel = p.selectedRows || st[0];
    function setSel(next) { st[1](next); if (p.onSelectionChange) p.onSelectionChange(next); }
    var all = rows.length > 0 && sel.length === rows.length, some = sel.length > 0 && !all;
    var headBox = R.useRef(null);
    R.useEffect(function () { if (headBox.current) headBox.current.indeterminate = some; });
    var sort = p.sort || {};
    var head = [];
    if (selectable) head.push(h('th', { key: '__sel', className: 'lf-table-check', scope: 'col' },
      h('input', { type: 'checkbox', className: 'lf-check', ref: headBox, checked: all, 'aria-label': 'Select all rows',
        onChange: function () { setSel(all ? [] : rows.map(function (r, i) { return i; })); } })));
    cols.forEach(function (c) {
      var dir = sort.column === c.label ? sort.direction || 'ascending' : null;
      head.push(h('th', { key: c.label, scope: 'col', 'aria-sort': c.sortable ? (dir || 'none') : undefined, style: c.align ? { textAlign: c.align } : undefined },
        c.sortable ? h('button', { type: 'button', className: cx('lf-sort', dir && 'is-sorted'), onClick: function () { if (p.onSort) p.onSort(c.label); } },
          c.label, h(Icon, { name: dir === 'descending' ? 'chevron-down' : dir ? 'chevron-up' : 'sort', size: 16, className: 'lf-sort-icon' })) : c.label));
    });
    if (p.rowActions) head.push(h('th', { key: '__act', scope: 'col', className: 'lf-table-act' }, hidden('Actions')));
    var body = rows.map(function (r, i) {
      var name = textOf(r[0]) || 'row ' + (i + 1);
      var isSel = sel.indexOf(i) >= 0 || p.selected === i;
      var cells = [];
      if (selectable) cells.push(h('td', { key: '__sel', className: 'lf-table-check' },
        h('input', { type: 'checkbox', className: 'lf-check', checked: sel.indexOf(i) >= 0, 'aria-label': 'Select ' + name,
          onChange: function () { setSel(sel.indexOf(i) >= 0 ? sel.filter(function (x) { return x !== i; }) : sel.concat([i])); } })));
      r.forEach(function (cell, j) {
        cells.push(h('td', { key: j, style: cols[j] && cols[j].align ? { textAlign: cols[j].align } : undefined },
          cell, j === 0 && p.selected === i && !selectable ? hidden(' (selected)') : null));
      });
      if (p.rowActions) cells.push(h('td', { key: '__act', className: 'lf-table-act' },
        h(ActionMenu, { ariaLabel: 'Actions for ' + name, align: 'right', items: p.rowActions })));
      return h('tr', { key: i, className: isSel ? 'is-selected' : undefined }, cells);
    });
    return h('div', { className: cx('lf-table-wrap', 'lf-sketch', p.className) },
      h('table', { className: 'lf-table' },
        p.caption ? h('caption', { className: 'lf-table-caption' }, p.caption) : null,
        h('thead', null, h('tr', null, head)),
        h('tbody', null, body)),
      p.emptyState && !rows.length ? p.emptyState : null,
      p.pagination ? h('div', { className: 'lf-table-foot' }, h(Pagination, p.pagination)) : null);
  }

  /* ---------- FilterBar ---------- */
  function FilterBar(p) {
    ensureDefs();
    var selCount = p.selectedCount || 0;
    if (selCount > 0) {
      return h('div', { className: cx('lf-filterbar', 'lf-filterbar-bulk', 'lf-sketch', p.className), role: 'toolbar', 'aria-label': 'Bulk actions' },
        h('span', { className: 'lf-filterbar-count', role: 'status' }, selCount + ' selected'),
        h('div', { className: 'lf-filterbar-group' }, p.bulkActions),
        h('span', { className: 'lf-filterbar-spacer' }),
        h(Button, { size: 'sm', variant: 'ghost', onClick: p.onClearSelection }, 'Clear selection'));
    }
    var filters = p.filters || [];
    var anySet = filters.some(function (f) { return f.value; });
    return h('div', { className: cx('lf-filterbar', p.className), role: 'group', 'aria-label': p.ariaLabel || 'Search and filters' },
      p.search !== false ? h(TextField, {
        className: 'lf-filterbar-search', icon: 'search', 'aria-label': p.searchLabel || 'Search',
        placeholder: p.searchPlaceholder || 'Search', defaultValue: p.searchValue
      }) : null,
      filters.map(function (f) {
        return h(Button, {
          key: f.label, size: 'sm', className: cx('lf-filter', f.value && 'is-set'), 'aria-haspopup': 'listbox',
          onClick: f.onClick
        }, f.value ? f.label + ': ' + f.value : f.label, h(Icon, { name: 'chevron-down', size: 18 }));
      }),
      anySet ? h(Button, { size: 'sm', variant: 'ghost', onClick: p.onClearFilters }, 'Clear filters') : null,
      h('span', { className: 'lf-filterbar-spacer' }),
      p.resultCount != null ? h('span', { className: 'lf-filterbar-results', role: 'status' }, p.resultCount) : null,
      p.actions ? h('div', { className: 'lf-filterbar-group' }, p.actions) : null);
  }

  /* ---------- Details ---------- */
  function Details(p) {
    var items = p.items || [];
    return h('dl', { className: cx('lf-details', p.columns === 2 ? 'lf-details-grid' : 'lf-details-rows', p.className) },
      items.map(function (it, i) {
        var empty = it.value == null || it.value === '';
        return h('div', { key: i, className: 'lf-details-item' },
          h('dt', null, it.label),
          h('dd', null, empty ? h('span', { className: 'lf-details-empty' }, p.emptyText || 'Not provided') : it.value));
      }));
  }

  /* ---------- EmptyState ---------- */
  function EmptyState(p) {
    ensureDefs();
    return h('div', { className: cx('lf-empty', p.boxed !== false && 'lf-sketch lf-empty-boxed', p.className), role: p.role || undefined },
      p.icon ? h('span', { className: 'lf-empty-icon lf-sketch', 'aria-hidden': true }, h(Icon, { name: p.icon, size: 30 })) : null,
      h(p.headingLevel ? 'h' + p.headingLevel : 'h3', { className: 'lf-empty-title' }, p.title),
      p.message ? h('p', { className: 'lf-empty-msg' }, p.message) : null,
      p.actions ? h('div', { className: 'lf-empty-actions' }, p.actions) : null);
  }

  var api = {
    Button: Button, TextField: TextField, Select: Select, Choice: Choice, ChoiceGroup: ChoiceGroup, Card: Card,
    ImagePlaceholder: ImagePlaceholder, TextLines: TextLines, NavBar: NavBar, Tabs: Tabs, Table: Table,
    Dialog: Dialog, Tag: Tag, Avatar: Avatar, Annotation: Annotation, StepMarker: StepMarker, Arrow: Arrow,
    Stepper: Stepper, Icon: Icon,
    SideNav: SideNav, Breadcrumbs: Breadcrumbs, PageHeader: PageHeader, SidePanel: SidePanel, BrowserFrame: BrowserFrame,
    FilterBar: FilterBar, Pagination: Pagination, Details: Details, EmptyState: EmptyState, ActionMenu: ActionMenu
  };
  window.Crappi = Object.assign(window.Crappi || {}, api);
})();
