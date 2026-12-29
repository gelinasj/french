/* Grammaire progressive — reader app (no build step, no dependencies). */
(() => {
  'use strict';

  const B = window.BOOK;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const main = $('#main');
  const content = $('#content');

  /* ───────────── Storage ───────────── */
  const STORE_KEY = 'gpf.v1';
  const store = (() => {
    const base = { answers: {}, notes: {}, en: false, last: null };
    try { return Object.assign(base, JSON.parse(localStorage.getItem(STORE_KEY) || '{}')); }
    catch { return base; }
  })();
  let saveTimer;
  function save(flash) {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); if (flash) flashSaved(); }
      catch (e) { console.warn('save failed', e); }
    }, 200);
  }
  let savedTimer;
  function flashSaved() {
    const el = $('#saved');
    el.classList.add('on');
    clearTimeout(savedTimer);
    savedTimer = setTimeout(() => el.classList.remove('on'), 900);
  }

  /* ───────────── Text ───────────── */
  const T = (v, lang) => v == null ? '' : typeof v === 'string' ? v : (v[lang] ?? v.fr ?? '');
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const frTypo = s => s
    .replace(/ ([?!;»])/g, '\u202F$1')
    .replace(/ :/g, '\u00A0:')
    .replace(/« /g, '«\u00A0');
  const plain = s => String(s || '')
    .replace(/\[\[_?~?([^\]|]*)[^\]]*\]\]/g, '…')
    .replace(/\{\{(.*?)\}\}/g, '$1')
    .replace(/\*+/g, '').replace(/<[^>]+>/g, '').replace(/\n/g, ' ');

  const ANS = {};        // key -> { alts, open, line, prev?, next?, group? }
  const GROUPS = {};     // set group -> keys (answers in any order, each used once)
  const EX_KEYS = {};    // exercise id -> graded keys
  const PAGE_KEYS = {};  // page id -> graded keys

  function blank(inner, ctx) {
    let line = false, open = false, link = false;
    if (inner[0] === '_') { line = true; inner = inner.slice(1); }
    if (inner[0] === '~') { open = true; inner = inner.slice(1); }
    if (inner[0] === '&') { link = true; inner = inner.slice(1); }
    let group = null;
    const gm = inner.match(/^#(\S+)\s+/);
    if (gm) { group = `${ctx.ex}:${gm[1]}`; inner = inner.slice(gm[0].length); }
    const alts = inner.split('|').map(x => x.trim()).filter(Boolean);
    const key = `${ctx.ex}-${ctx.n++}`;
    ANS[key] = { alts, open, line };
    if (group) { ANS[key].group = group; (GROUPS[group] = GROUPS[group] || []).push(key); }
    if (link && ctx.lastKey) { ANS[key].prev = ctx.lastKey; ANS[ctx.lastKey].next = key; }
    ctx.lastKey = key;
    if (!open) {
      (EX_KEYS[ctx.ex] = EX_KEYS[ctx.ex] || []).push(key);
      (PAGE_KEYS[ctx.pageId] = PAGE_KEYS[ctx.pageId] || []).push(key);
    }
    const shown = esc(frTypo(alts[0] || ''));
    const cls = `blank${line ? ' line' : ''}${open ? ' open' : ''}`;
    if (line) {
      return `<span class="${cls}" data-key="${key}"><textarea rows="1" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="Réponse"></textarea><span class="ans">${shown}</span></span>`;
    }
    const w = Math.max(3, ...alts.map(a => a.length)) + 1.5;
    return `<span class="${cls}" data-key="${key}" data-w="${w}"><input type="text" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" aria-label="Réponse" style="width:${w}ch"><span class="ans">${shown}</span></span>`;
  }
  function gap(inner) {
    const t = inner.replace(/^_?~?&?/, '').replace(/^#\S+\s+/, '').split('|')[0].trim();
    return t ? `<span class="gap">${t}</span>` : '<span class="gap">…</span>';
  }
  /* *italic* / **bold** with arbitrary nesting (e.g. "***Elle est** belle*", "*Je suis **à***"),
     always producing well-formed HTML. */
  function emphasis(s) {
    const stack = [];
    const tag = { i: ['<i>', '</i>'], b: ['<b>', '</b>'] };
    const toggle = t => {
      const at = stack.lastIndexOf(t);
      if (at === -1) { stack.push(t); return tag[t][0]; }
      const above = stack.splice(at);           // t and everything opened after it
      let out = above.slice().reverse().map(x => tag[x][1]).join('');
      above.slice(1).forEach(x => { stack.push(x); out += tag[x][0]; });
      return out;
    };
    const out = s.replace(/\*{1,3}/g, run => {
      if (run.length === 1) return toggle('i');
      if (run.length === 2) return toggle('b');
      // "***": close whatever is open (innermost first), otherwise open italic then bold
      const bi = stack.includes('b'), ii = stack.includes('i');
      if (bi && ii) return stack[stack.length - 1] === 'b' ? toggle('b') + toggle('i') : toggle('i') + toggle('b');
      if (bi) return toggle('b') + toggle('i');
      if (ii) return toggle('i') + toggle('b');
      return toggle('i') + toggle('b');
    });
    return out + stack.reverse().map(x => tag[x][1]).join('');
  }

  function md(s, lang, ctx) {
    if (!s) return '';
    const toks = [];
    s = s.replace(/\[\[(.*?)\]\]/g, (_, inner) => { toks.push(inner); return `\u0000${toks.length - 1}\u0000`; });
    s = s.replace(/\{\{(.*?)\}\}/g, '<span class="model">$1</span>');
    s = emphasis(s);
    if (lang === 'fr') s = frTypo(s);
    s = s.replace(/\n/g, '<br>');
    if (lang === 'fr') {
      // Keep word-suffix blanks (e.g. « prêt[[e]] ») and immediately-following punctuation glued to the blank
      return s.replace(/([\p{L}\p{N}’'-]*)\u0000(\d+)\u0000(\u202F?[?!;.,…])?/gu, (_, pre, i, post) => {
        const b = blank(toks[i], ctx);
        const isLine = toks[i][0] === '_';
        if (isLine || (!pre && !post)) return (pre || '') + b + (post || '');
        return `<span class="word-blank">${pre || ''}${b}${post || ''}</span>`;
      });
    }
    return s.replace(/\u0000(\d+)\u0000/g, (_, i) => gap(toks[i]));
  }

  /* ───────────── Icons ───────────── */
  const ICON = {
    note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l10-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/></svg>',
    warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>'
  };
  const ICON_TITLE = { note: 'Remarque phonétique', warn: 'Mise en garde' };
  const withIcon = (b, html) => b.icon
    ? `<div class="has-icon"><span class="block-icon" title="${ICON_TITLE[b.icon] || ''}">${ICON[b.icon] || ''}</span>${html}</div>`
    : html;

  /* ───────────── Rendering ───────────── */
  const INDEX = [];       // palette entries
  const ID_CHAPTER = {};  // element id -> chapter number

  function pair(cls, v, ctx, preFr = '', preEn = '') {
    return `<div class="pair ${cls}"><div class="fr" lang="fr">${preFr}${md(T(v, 'fr'), 'fr', ctx)}</div><div class="en" lang="en">${preEn}${md(T(v, 'en'), 'en', ctx)}</div></div>`;
  }
  const blocks = (list, ctx) => (list || []).map(b => {
    const fn = R[b.t];
    if (!fn) { console.warn('Unknown block', b); return ''; }
    return fn(b, ctx);
  }).join('');

  function addIndex(entry, ctx) {
    entry.chapter = ctx.ch.n;
    entry.page = ctx.page.page;
    entry.href = `#/${ctx.ch.n}/${entry.id}`;
    ID_CHAPTER[entry.id] = ctx.ch.n;
    INDEX.push(entry);
  }

  const R = {
    box: (b, c) => `<div class="box">${pair('', b, c)}</div>`,
    p: (b, c) => withIcon(b, pair('p', b, c)),
    h: (b, c) => {
      const id = `${c.page.id}-h${++c.h}`;
      addIndex({ id, kind: 'Point', fr: plain(T(b, 'fr')), en: plain(T(b, 'en')) }, c);
      return `<h3 class="h" id="${id}">${md(T(b, 'fr'), 'fr', c)}<span class="en-sub" lang="en">${md(T(b, 'en'), 'en', c)}</span></h3>`;
    },
    section: (b, c) => {
      const id = `${c.page.id}-s${++c.s}`;
      addIndex({ id, kind: 'Leçon', fr: plain(T(b, 'fr')), en: plain(T(b, 'en')), section: true }, c);
      c.page._sections.push({ id, title: b });
      return `<h2 class="section-title" id="${id}">${md(T(b, 'fr'), 'fr', c)}<span class="en-sub" lang="en">${md(T(b, 'en'), 'en', c)}</span></h2>`;
    },
    li: (b, c) => withIcon(b, pair('li', b, c)),
    ex: (b, c) => withIcon(b, pair(`ex${b.indent === 0 ? ' indent-0' : b.indent ? ' indent-2' : ''}`, b, c)),
    aside: (b, c) => `<div class="aside-note">${pair('', b, c)}</div>`,
    label: (b, c) => pair('label', b, c),
    item: (b, c) => withIcon(b, pair('item', b, c,
      b.n != null ? `<span class="num">${b.n}.</span>` : '',
      b.n != null ? `<span class="num">${b.n}.</span>` : '')),
    line: (b, c) => withIcon(b, pair('line', b, c)),
    brace: (b, c) => {
      const side = lang => `<div class="braces">${b.groups.map(g =>
        `<div class="brace"><div class="lead">${md(T(g.lead, lang), lang, c)}</div><div class="items">${
          g.items.map(it => `<div>${md(T(it, lang), lang, c)}</div>`).join('')}</div></div>`).join('')}</div>`;
      return withIcon(b, `<div class="pair brace-pair"><div class="fr" lang="fr">${side('fr')}</div><div class="en" lang="en">${side('en')}</div></div>`);
    },
    cols: (b, c) => {
      const n = b.cols.length;
      const style = `--n:${n}${b.sizes ? `;--cols:${b.sizes}` : ''}`;
      const simple = x => ['item', 'line', 'ex', 'p', 'label'].includes(x.t);
      const len = b.cols[0].length;
      // Row-aligned grid when every column is a same-length list of simple lines (keeps
      // left/right pairs on the same baseline). In English mode, CSS restores column order.
      if (n > 1 && len > 1 && b.cols.every(col => col.length === len && col.every(simple))) {
        // reading order: row by row when the first column is numbered and the others are its
        // unnumbered counterparts (pairs), else column by column
        const order = b.order || (b.cols[0].some(x => x.n != null) && b.cols.slice(1).every(col => col.every(x => x.n == null)) ? 'rows' : 'cols');
        let cells = '';
        for (let r = 0; r < len; r++) b.cols.forEach((col, ci) => {
          cells += `<div class="cell" style="--o:${ci * 100 + r}">${R[col[r].t](col[r], c)}</div>`;
        });
        return `<div class="cols rows" data-order="${order}" style="${style}">${cells}</div>`;
      }
      return `<div class="cols" style="${style}">${b.cols.map(col => `<div class="col">${blocks(col, c)}</div>`).join('')}</div>`;
    },
    table: (b, c) => {
      const cell = (v, tag) => {
        const fr = md(T(v, 'fr'), 'fr', c);
        const en = typeof v === 'object' && v && v.en != null ? md(T(v, 'en'), 'en', c) : '';
        return `<${tag}><span class="fr" lang="fr">${fr}</span>${en && T(v, 'en') !== T(v, 'fr') ? `<span class="en" lang="en">${en}</span>` : ''}</${tag}>`;
      };
      const wide = b.rows[0] && b.rows[0].length >= 5;
      return `<div class="table-wrap"><table class="t${wide ? ' compact' : ''}">${b.head ? `<thead><tr>${b.head.map(h => cell(h, 'th')).join('')}</tr></thead>` : ''}<tbody>${
        b.rows.map(r => `<tr>${r.map(v => cell(v, 'td')).join('')}</tr>`).join('')}</tbody></table></div>`;
    },
    refs: (b, c) => `<div class="refs"><span class="lbl">Voir aussi</span>${b.items.map(r => {
      const inner = `${md(T(r, 'fr'), 'fr', c)}<span class="en" lang="en">${md(T(r, 'en'), 'en', c)}</span>`;
      return r.to ? `<a class="ref" href="#/${chapterOfPage(r.to)}/${r.to}">${inner}</a>` : `<span class="ref">${inner}</span>`;
    }).join('')}</div>`,
    img: (b) => `<figure class="img"><img src="${esc(b.src)}" alt="${esc(T(b.alt, 'fr'))}" loading="lazy">${b.caption ? `<figcaption>${esc(T(b.caption, 'fr'))}</figcaption>` : ''}</figure>`,
    frame: (b, c) => `<div class="frame">${b.title
      ? `<div class="frame-bar"><span class="fr">${md(T(b.title, 'fr'), 'fr', c)}</span><span class="en" lang="en">${md(T(b.title, 'en'), 'en', c)}</span></div>` : ''
      }<div class="frame-body">${blocks(b.body, c)}</div></div>`,
    notes: (b) => `<textarea class="notes" data-note="${esc(b.id)}" rows="${b.rows || 3}" spellcheck="false" placeholder="${esc(T(b.placeholder, 'fr') || 'Vos notes…')}"></textarea>`,
    exercise: (b, c) => {
      const ex = Object.assign({}, c, { ex: b.id, n: 0 });
      EX_KEYS[b.id] = EX_KEYS[b.id] || [];
      addIndex({ id: b.id, kind: 'Exercice', n: b.n, fr: plain(T(b.instr, 'fr')), en: plain(T(b.instr, 'en')) }, c);
      c.page._exercises.push(b);
      const head = `<div class="ex-head">
        <span class="ex-no${b.recap ? ' recap' : ''}" title="${b.recap ? 'Exercice récapitulatif' : 'Exercice'}">${b.n}</span>
        ${b.free ? '<span class="ex-free" title="Production libre ou guidée">»</span>' : ''}
        <div class="ex-instr">${pair('', b.instr, ex)}</div>
        <div class="ex-tools"><button class="chip quiet" data-act="reveal" title="Afficher les réponses de cet exercice">Réponses</button><button class="chip quiet" data-act="clear" title="Effacer cet exercice">Effacer</button></div>
      </div>`;
      return `<section class="exercise" id="${b.id}">${head}<div class="ex-body">${blocks(b.body, ex)}</div></section>`;
    }
  };

  function chapterOfPage(id) {
    const n = +String(id).replace(/\D/g, '');
    const ch = B.chapters.find(c => c.pages.includes(n));
    return ch ? ch.n : 1;
  }

  function renderPage(p, ch) {
    p._sections = []; p._exercises = [];
    const c = { ch, page: p, pageId: p.id, ex: `${p.id}x`, n: 0, h: 0, s: 0 };
    PAGE_KEYS[p.id] = PAGE_KEYS[p.id] || [];
    addIndex({ id: p.id, kind: p.kind === 'exercises' ? 'Exercices' : 'Leçon', fr: plain(T(p.title, 'fr')), en: plain(T(p.title, 'en')) }, c);
    return `<section class="page ${p.kind}" id="${p.id}" data-page="${p.page}">
      <div class="page-mark"><span>Page ${p.page}</span></div>
      <h2 class="page-title">${md(T(p.title, 'fr'), 'fr', c)}<span class="en-sub" lang="en">${md(T(p.title, 'en'), 'en', c)}</span></h2>
      ${blocks(p.blocks, c)}
    </section>`;
  }

  const CHAPTER_HTML = {};
  function prepare() {
    B.chapters.forEach((ch, i) => {
      const pages = ch.pages.map(n => B.pages[n]).filter(Boolean);
      ID_CHAPTER[`c${ch.n}`] = ch.n;
      INDEX.push({ id: `c${ch.n}`, kind: 'Chapitre', fr: plain(T(ch.title, 'fr')), en: plain(T(ch.title, 'en')), href: `#/${ch.n}`, chapter: ch.n, page: ch.pages[0] });
      const prev = B.chapters[i - 1], next = B.chapters[i + 1];
      const range = `pp. ${ch.pages[0]}–${ch.pages[ch.pages.length - 1]}`;
      CHAPTER_HTML[ch.n] = `
        <header class="chapter-head">
          <div class="breadcrumb"><span>Chapitre ${ch.n}</span><span>${range}</span></div>
          <h1><span class="no">${ch.n}</span>${md(T(ch.title, 'fr'), 'fr', {})}</h1>
          <div class="en-sub" lang="en">${md(T(ch.title, 'en'), 'en', {})}</div>
        </header>
        ${pages.map(p => renderPage(p, ch)).join('')}
        <nav class="pager">
          ${prev ? `<a class="prev" href="#/${prev.n}">Précédent<span>${md(T(prev.title, 'fr'), 'fr', {})}</span></a>` : `<a class="prev" href="#/">Accueil<span>Sommaire</span></a>`}
          ${next ? `<a class="next" href="#/${next.n}">Suivant<span>${md(T(next.title, 'fr'), 'fr', {})}</span></a>` : ''}
        </nav>`;
    });
  }

  /* ───────────── Grading ───────────── */
  const norm = s => String(s || '').normalize('NFC').toLowerCase()
    .replace(/[’‘`´]/g, "'").replace(/[\u00A0\u202F]/g, ' ')
    .replace(/«\s*/g, '«').replace(/\s*»/g, '»')
    .replace(/\s+([?!:;,.])/g, '$1')
    .replace(/\s+/g, ' ').replace(/^[\s–—-]+/, '').replace(/[\s.!?…,;:]+$/, '').trim();

  function matchIdx(key, value) {
    const v = norm(value);
    return ANS[key].alts.map((x, i) => norm(x) === v ? i : -1).filter(i => i >= 0);
  }
  function stateOf(key, value) {
    const a = ANS[key];
    if (!a) return '';
    if (a.open) return a.alts.length ? 'sample' : '';
    if (!value.trim()) return a.line ? 'cmp' : 'empty';
    const idx = matchIdx(key, value);
    if (!idx.length) return a.line ? 'cmp' : 'bad';
    // linked pair (e.g. « nous » + « sommes » vs « on » + « est »): both must pick the same alternative
    const partner = a.prev || a.next;
    const pv = partner ? (store.answers[partner] || '') : '';
    if (pv.trim()) {
      const pi = matchIdx(partner, pv);
      if (pi.length && !idx.some(i => pi.includes(i))) return 'bad';
    }
    // set group: the same answer may not be used twice
    if (a.group) {
      const v = norm(value);
      const before = GROUPS[a.group].slice(0, GROUPS[a.group].indexOf(key));
      if (before.some(k => norm(store.answers[k] || '') === v)) return 'bad';
    }
    return 'ok';
  }
  function updateBlank(el) {
    const field = el.querySelector('input,textarea');
    const ex = el.closest('.exercise');
    const revealed = ex && ex.classList.contains('revealed');
    if (!revealed) { delete el.dataset.state; field.placeholder = ''; return; }
    const st = stateOf(el.dataset.key, field.value);
    el.dataset.state = st;
    field.placeholder = st === 'empty' ? (ANS[el.dataset.key].alts[0] || '') : '';
  }
  function setRevealed(ex, on) {
    ex.classList.toggle('revealed', on);
    const btn = ex.querySelector('[data-act="reveal"]');
    if (btn) btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    ex.querySelectorAll('.blank').forEach(updateBlank);
    ex.querySelectorAll('.blank.line textarea').forEach(autosize);
  }

  /* ───────────── Fields ───────────── */
  const measureCtx = document.createElement('canvas').getContext('2d');
  function autosize(t) {
    // line blanks are inline boxes that grow with their text, then wrap and grow in height
    const cs = getComputedStyle(t);
    measureCtx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const longest = Math.max(0, ...t.value.split('\n').map(l => measureCtx.measureText(l).width));
    const a = ANS[t.parentElement.dataset.key];
    const target = a && a.alts[0] ? Math.min(measureCtx.measureText(a.alts[0]).width * 1.05, 520) : 150;
    t.style.width = Math.ceil(Math.max(longest, target, 90) + 18) + 'px';
    t.style.height = 'auto';
    t.style.height = t.scrollHeight + 'px';
  }
  function sizeInput(inp) {
    const base = +inp.parentElement.dataset.w || 4;
    inp.style.width = Math.max(base, inp.value.length + 1.5) + 'ch';
  }
  function hydrate() {
    $$('.blank', content).forEach(el => {
      const f = el.querySelector('input,textarea');
      f.value = store.answers[el.dataset.key] || '';
      if (f.tagName === 'INPUT') sizeInput(f);
    });
    $$('textarea.notes', content).forEach(t => { t.value = store.notes[t.dataset.note] || ''; });
    requestAnimationFrame(() => $$('.blank.line textarea', content).forEach(autosize));
  }

  content.addEventListener('input', e => {
    const t = e.target;
    const bl = t.closest('.blank');
    if (bl) {
      const v = t.value;
      if (v) store.answers[bl.dataset.key] = v; else delete store.answers[bl.dataset.key];
      if (t.tagName === 'INPUT') sizeInput(t); else autosize(t);
      updateBlank(bl);
      const a = ANS[bl.dataset.key];
      [a && a.prev, a && a.next, ...(a && a.group ? GROUPS[a.group] : [])].filter(Boolean).forEach(k => {
        const other = content.querySelector(`.blank[data-key="${k}"]`);
        if (other) updateBlank(other);
      });
      save(true);
      scheduleProgress();
    } else if (t.matches('textarea.notes')) {
      if (t.value) store.notes[t.dataset.note] = t.value; else delete store.notes[t.dataset.note];
      save(true);
    }
  });

  // Fields in reading order (column-ordered grids are read column by column)
  function fieldOrder() {
    const list = $$('.blank input, .blank textarea', content);
    const out = [];
    let i = 0;
    while (i < list.length) {
      const grid = list[i].closest('.cols.rows[data-order="cols"]');
      if (!grid) { out.push(list[i++]); continue; }
      const run = [];
      while (i < list.length && list[i].closest('.cols.rows[data-order="cols"]') === grid) run.push(list[i++]);
      const o = el => +getComputedStyle(el.closest('.cell')).getPropertyValue('--o') || 0;
      run.map((el, k) => ({ el, k, o: o(el) })).sort((a, b) => a.o - b.o || a.k - b.k).forEach(x => out.push(x.el));
    }
    return out;
  }

  content.addEventListener('keydown', e => {
    const t = e.target;
    if (!t.closest || !t.closest('.blank')) return;
    if (e.key === 'Enter' && !e.shiftKey && !e.altKey && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      const all = fieldOrder();
      const i = all.indexOf(t);
      const next = all[i + 1];
      if (next) { next.focus(); if (next.select) next.select(); } else t.blur();
    }
  });

  content.addEventListener('click', e => {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const ex = btn.closest('.exercise');
    if (btn.dataset.act === 'reveal') {
      anchored(() => setRevealed(ex, !ex.classList.contains('revealed')));
    } else if (btn.dataset.act === 'clear') {
      if (btn.dataset.confirm !== '1') {
        btn.dataset.confirm = '1';
        btn.textContent = 'Confirmer ?';
        setTimeout(() => { btn.dataset.confirm = ''; btn.textContent = 'Effacer'; }, 2500);
        return;
      }
      btn.dataset.confirm = ''; btn.textContent = 'Effacer';
      ex.querySelectorAll('.blank').forEach(bl => {
        const f = bl.querySelector('input,textarea');
        f.value = ''; delete store.answers[bl.dataset.key];
        if (f.tagName === 'INPUT') sizeInput(f); else autosize(f);
        updateBlank(bl);
      });
      ex.querySelectorAll('textarea.notes').forEach(t => { t.value = ''; delete store.notes[t.dataset.note]; });
      save(true);
      scheduleProgress();
    }
  });

  /* ───────────── Scroll anchoring (keep your place when layout changes) ───────────── */
  function anchorEl() {
    const top = 60 + 8;
    const active = document.activeElement;
    if (active && content.contains(active)) {
      const r = active.getBoundingClientRect();
      if (r.bottom > top && r.top < innerHeight) return active;
    }
    const cands = $$('.pair, h2, h3, .ex-head, .frame-bar, table.t, .chapter-head', content);
    for (const el of cands) {
      if (el.offsetParent === null) continue;
      const r = el.getBoundingClientRect();
      if (r.bottom > top) return el;
    }
    return null;
  }
  function anchored(fn) {
    const a = anchorEl();
    const before = a ? a.getBoundingClientRect().top : 0;
    fn();
    if (a) {
      const after = a.getBoundingClientRect().top;
      if (Math.abs(after - before) > 1) window.scrollBy(0, after - before);
    }
  }

  /* ───────────── Toggles ───────────── */
  let answersOn = false;
  function setEn(on) {
    anchored(() => {
      document.body.classList.toggle('en-on', on);
      $$('.blank.line textarea', content).forEach(autosize);
    });
    store.en = on; save();
    $('#tg-en').setAttribute('aria-pressed', on);
  }
  function setAnswers(on) {
    answersOn = on;
    anchored(() => $$('.exercise', content).forEach(ex => setRevealed(ex, on)));
    $('#tg-ans').setAttribute('aria-pressed', on);
  }
  $('#tg-en').addEventListener('click', () => setEn(!document.body.classList.contains('en-on')));
  $('#tg-ans').addEventListener('click', () => setAnswers(!answersOn));

  /* ───────────── Theme ───────────── */
  const root = document.documentElement;
  const darkMQ = matchMedia('(prefers-color-scheme: dark)');
  function applyTheme(t, animate) {
    if (animate) {
      root.classList.add('theme-anim');
      setTimeout(() => root.classList.remove('theme-anim'), 260);
    }
    root.dataset.theme = t;
  }
  function toggleTheme() {
    const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    store.theme = t; save();           // an explicit choice overrides the system setting
    applyTheme(t, true);
  }
  darkMQ.addEventListener('change', e => { if (!store.theme) applyTheme(e.matches ? 'dark' : 'light', true); });
  $('#tg-theme').addEventListener('click', toggleTheme);
  applyTheme(store.theme || (darkMQ.matches ? 'dark' : 'light'));

  /* ───────────── Progress ───────────── */
  const filled = keys => keys.filter(k => (store.answers[k] || '').trim()).length;
  let progTimer;
  function scheduleProgress() { clearTimeout(progTimer); progTimer = setTimeout(updateProgress, 150); }
  function updateProgress() {
    $$('[data-prog-page]').forEach(el => {
      const keys = PAGE_KEYS[el.dataset.progPage] || [];
      const f = filled(keys);
      el.textContent = keys.length ? (f === keys.length ? '✓' : `${f}/${keys.length}`) : '';
      el.classList.toggle('done', keys.length > 0 && f === keys.length);
    });
    $$('[data-prog-ex]').forEach(el => {
      const keys = EX_KEYS[el.dataset.progEx] || [];
      const f = filled(keys);
      el.classList.toggle('part', f > 0 && f < keys.length);
      el.classList.toggle('done', keys.length > 0 && f === keys.length);
    });
    $$('[data-prog-ch]').forEach(el => {
      const ch = B.chapters.find(c => c.n === +el.dataset.progCh);
      const keys = ch.pages.flatMap(n => B.pages[n] ? PAGE_KEYS[B.pages[n].id] || [] : []);
      const f = filled(keys);
      el.textContent = keys.length ? `${Math.round(100 * f / keys.length)} %` : '';
    });
  }

  /* ───────────── Sidebar ───────────── */
  function renderSidebar() {
    $('#side-nav').innerHTML = B.chapters.map(ch => `
      <div class="side-group">
        <h4><a href="#/${ch.n}"><span class="no">Chapitre ${ch.n}</span>${md(T(ch.title, 'fr'), 'fr', {})}</a></h4>
        <ul>${ch.pages.map(n => B.pages[n]).filter(Boolean).map(p => {
          const isEx = p.kind === 'exercises';
          let h = `<li><a class="side-link" data-target="${p.id}" href="#/${ch.n}/${p.id}"><span class="lbl">${md(T(p.title, 'fr'), 'fr', {})}</span>${
            isEx ? `<span class="meta" data-prog-page="${p.id}"></span>` : `<span class="meta">p. ${p.page}</span>`}</a>`;
          (p._sections || []).forEach(s => {
            h += `<a class="side-link sub" data-target="${s.id}" href="#/${ch.n}/${s.id}"><span class="lbl">${md(T(s.title, 'fr'), 'fr', {})}</span></a>`;
          });
          if (isEx && p._exercises.length) {
            h += `<div class="ex-dots">${p._exercises.map(e =>
              `<a href="#/${ch.n}/${e.id}" data-target="${e.id}" data-prog-ex="${e.id}" title="Exercice ${e.n} · p. ${p.page}" class="${e.recap ? 'recap' : ''}">${e.n}</a>`).join('')}</div>`;
          }
          return h + '</li>';
        }).join('')}</ul>
      </div>`).join('');
    updateProgress();
  }

  /* ───────────── Home ───────────── */
  function renderHome() {
    const last = store.last && ID_CHAPTER[store.last.split('/').pop()] ? store.last : null;
    const lastEntry = last ? INDEX.find(x => x.href === last) : null;
    content.innerHTML = `
      <section class="hero"><div class="hero-inner">
        <div class="kicker">${T(B.level, 'fr')} · CLE International</div>
        <h1>${T(B.title, 'fr')}</h1>
        <p>Les leçons et les exercices du livre, avec la traduction anglaise à portée de main, les réponses, et votre progression enregistrée dans ce navigateur.</p>
        <a class="cta" href="${last || '#/1'}">${last ? 'Reprendre' : 'Commencer'} →</a>
        ${lastEntry ? `<div class="fine" style="margin-top:6px">${lastEntry.kind} · ${esc(lastEntry.fr)} · p. ${lastEntry.page}</div>` : ''}
      </div></section>
      <div class="home-body">
        <h2>Sommaire</h2>
        <ul class="toc-list">${B.chapters.map(ch => `
          <li><a href="#/${ch.n}"><span class="n">${ch.n}</span><span class="t">${md(T(ch.title, 'fr'), 'fr', {})}<small>${md(T(ch.title, 'en'), 'en', {})}</small></span><span class="p"><span data-prog-ch="${ch.n}"></span> · pp. ${ch.pages[0]}–${ch.pages[ch.pages.length - 1]}</span></a></li>`).join('')}
        </ul>
        <h2>Raccourcis</h2>
        ${shortcutsHTML()}
        <p class="fine">Les réponses ne figurent pas dans le livre (elles sont dans un livret séparé) : celles-ci ont été rédigées pour ce site. Les exercices libres proposent une suggestion. Votre progression est enregistrée localement ; utilisez « Exporter » dans le menu pour la sauvegarder.</p>
      </div>`;
    updateProgress();
  }
  function shortcutsHTML() {
    return `<dl class="shortcuts">
      <dt><kbd>T</kbd></dt><dd>Traduction anglaise <span>— appui long : aperçu momentané</span></dd>
      <dt><kbd>A</kbd></dt><dd>Afficher les réponses <span>— appui long : aperçu momentané</span></dd>
      <dt><kbd>⌥</kbd> <kbd>T</kbd> · <kbd>⌥</kbd> <kbd>A</kbd></dt><dd>Les mêmes, pendant la saisie d’une réponse</dd>
      <dt><kbd>⌘</kbd> <kbd>K</kbd> · <kbd>/</kbd></dt><dd>Aller à… (chapitre, page, exercice)</dd>
      <dt><kbd>[</kbd> <kbd>]</kbd></dt><dd>Page précédente / suivante</dd>
      <dt><kbd>D</kbd></dt><dd>Thème clair / sombre</dd>
      <dt><kbd>Entrée</kbd></dt><dd>Réponse suivante <span>· <kbd>Échap</kbd> quitte le champ</span></dd>
      <dt><kbd>?</kbd></dt><dd>Aide</dd>
    </dl>`;
  }

  /* ───────────── Router ───────────── */
  let currentCh = null;
  function parseHash() {
    const h = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    if (!h) return { home: true };
    const [a, b] = h.split('/');
    if (/^\d+$/.test(a) && CHAPTER_HTML[+a]) return { ch: +a, target: b };
    if (ID_CHAPTER[a]) return { ch: ID_CHAPTER[a], target: a };
    return { home: true };
  }
  function route() {
    const r = parseHash();
    document.body.classList.remove('nav-open');
    if (r.home) {
      currentCh = null;
      content.classList.add('home');
      renderHome();
      document.title = T(B.title, 'fr');
      window.scrollTo(0, 0);
      setActive(null);
      return;
    }
    if (currentCh !== r.ch) {
      currentCh = r.ch;
      content.classList.remove('home');
      content.innerHTML = CHAPTER_HTML[r.ch];
      hydrate();
      if (answersOn) $$('.exercise', content).forEach(ex => setRevealed(ex, true));
      const ch = B.chapters.find(c => c.n === r.ch);
      document.title = `${plain(T(ch.title, 'fr'))} — ${T(B.title, 'fr')}`;
    }
    const el = r.target && document.getElementById(r.target);
    if (el) el.scrollIntoView({ block: 'start' });
    else window.scrollTo(0, 0);
    onScroll();
  }
  window.addEventListener('hashchange', route);

  /* ───────────── Scroll spy ───────────── */
  let spyRaf = 0, lastSaveSpot = '';
  function onScroll() {
    if (spyRaf) return;
    spyRaf = requestAnimationFrame(() => {
      spyRaf = 0;
      if (currentCh == null) return;
      const line = 60 + innerHeight * 0.25;
      let page = null, sub = null, ex = null;
      for (const el of $$('.page, .section-title, .exercise', content)) {
        const top = el.getBoundingClientRect().top;
        if (top > line) break;
        if (el.classList.contains('page')) { page = el; sub = null; ex = null; }
        else if (el.classList.contains('section-title')) sub = el;
        else ex = el;
      }
      if (!page) page = $('.page', content);
      setActive(page && page.id, sub && sub.id, ex && ex.id);
      const spot = `#/${currentCh}/${(ex || sub || page || {}).id || ''}`;
      if (spot !== lastSaveSpot) { lastSaveSpot = spot; store.last = spot; save(); }
    });
  }
  function setActive(pageId, subId, exId) {
    $$('#side-nav [data-target]').forEach(a => {
      const t = a.dataset.target;
      const on = a.classList.contains('sub') ? t === subId
        : a.classList.contains('side-link') ? (t === pageId && !subId)
        : t === exId;
      a.classList.toggle('active', !!on);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ───────────── Page stepping ───────────── */
  function stepPage(dir) {
    const order = B.chapters.flatMap(ch => ch.pages.map(n => B.pages[n]).filter(Boolean).map(p => ({ ch: ch.n, id: p.id })));
    if (currentCh == null) { if (dir > 0) location.hash = `#/${order[0].ch}/${order[0].id}`; return; }
    const line = 60 + 24;
    let idx = 0;
    order.forEach((o, i) => {
      const el = document.getElementById(o.id);
      if (el && el.getBoundingClientRect().top <= line + 4) idx = i;
    });
    const cur = order[idx];
    const curEl = document.getElementById(cur.id);
    // going back from the middle of a page → go to that page's top first
    if (dir < 0 && curEl && curEl.getBoundingClientRect().top < line - 40) { location.hash = `#/${cur.ch}/${cur.id}`; if (location.hash === `#/${cur.ch}/${cur.id}`) curEl.scrollIntoView({ block: 'start' }); return; }
    const t = order[Math.min(order.length - 1, Math.max(0, idx + dir))];
    const h = `#/${t.ch}/${t.id}`;
    if (location.hash === h) document.getElementById(t.id)?.scrollIntoView({ block: 'start' });
    else location.hash = h;
  }

  /* ───────────── Palette ───────────── */
  const pal = $('#palette'), palInput = $('#palette-q'), palList = $('#palette-list');
  let palItems = [], palSel = 0;
  const fold = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  function openPalette() {
    pal.classList.add('open');
    palInput.value = '';
    filterPalette();
    palInput.focus();
  }
  function closePalette() { pal.classList.remove('open'); }
  function filterPalette() {
    const q = fold(palInput.value.trim());
    const terms = q.split(/\s+/).filter(Boolean);
    palItems = INDEX.filter(x => {
      if (!terms.length) return x.kind !== 'Point';
      const hay = fold(`${x.kind} ${x.n ? x.n : ''} ${x.fr} ${x.en} p${x.page} p. ${x.page} ch${x.chapter}`);
      return terms.every(t => hay.includes(t));
    }).slice(0, 60);
    palSel = 0;
    palList.innerHTML = palItems.length ? palItems.map((x, i) => `
      <li data-i="${i}" class="${i === palSel ? 'sel' : ''}">
        <span class="k">${x.kind}${x.n ? ' ' + x.n : ''}</span>
        <span class="x"><b>${esc(x.fr)}</b><i>${esc(x.en)}</i></span>
        <span class="pg">${x.kind === 'Chapitre' ? 'ch. ' + x.chapter : 'p. ' + x.page}</span>
      </li>`).join('') : '<div class="palette-empty">Aucun résultat</div>';
  }
  function movePal(d) {
    if (!palItems.length) return;
    palSel = (palSel + d + palItems.length) % palItems.length;
    $$('li', palList).forEach((li, i) => li.classList.toggle('sel', i === palSel));
    $$('li', palList)[palSel].scrollIntoView({ block: 'nearest' });
  }
  function goPal(i) {
    const x = palItems[i];
    if (!x) return;
    closePalette();
    if (location.hash === x.href) route(); else location.hash = x.href;
  }
  palInput.addEventListener('input', filterPalette);
  palInput.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); movePal(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); movePal(-1); }
    else if (e.key === 'Enter') { e.preventDefault(); goPal(palSel); }
    else if (e.key === 'Escape') { e.preventDefault(); closePalette(); }
  });
  palList.addEventListener('mousemove', e => {
    const li = e.target.closest('li'); if (!li) return;
    const i = +li.dataset.i; if (i === palSel) return;
    palSel = i; $$('li', palList).forEach((l, j) => l.classList.toggle('sel', j === palSel));
  });
  palList.addEventListener('click', e => { const li = e.target.closest('li'); if (li) goPal(+li.dataset.i); });
  pal.addEventListener('mousedown', e => { if (e.target === pal) closePalette(); });
  $('#search-btn').addEventListener('click', openPalette);

  /* ───────────── Help ───────────── */
  const help = $('#help');
  $('#help-body').innerHTML = shortcutsHTML();
  const openHelp = () => help.classList.add('open');
  const closeHelp = () => help.classList.remove('open');
  help.addEventListener('mousedown', e => { if (e.target === help) closeHelp(); });
  $('#help-btn').addEventListener('click', openHelp);

  /* ───────────── Keyboard ───────────── */
  const isTyping = el => el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
  const held = {};
  const HOLD_MS = 380;
  document.addEventListener('keydown', e => {
    if (pal.classList.contains('open')) return;
    const typing = isTyping(e.target);
    const k = e.key;
    if ((e.metaKey || e.ctrlKey) && !e.altKey && k.toLowerCase() === 'k') { e.preventDefault(); openPalette(); return; }
    if (k === 'Escape') {
      if (help.classList.contains('open')) closeHelp();
      else if (document.body.classList.contains('nav-open')) document.body.classList.remove('nav-open');
      else if (typing) e.target.blur();
      return;
    }
    if (e.metaKey || e.ctrlKey) return;
    const alt = e.altKey;
    if (typing && !alt) return;
    const which = alt ? (e.code === 'KeyT' ? 't' : e.code === 'KeyA' ? 'a' : '') : (k.toLowerCase() === 't' ? 't' : k.toLowerCase() === 'a' ? 'a' : '');
    if (which) {
      e.preventDefault();
      if (e.repeat) return;
      held[which] = performance.now();
      if (which === 't') setEn(!document.body.classList.contains('en-on'));
      else setAnswers(!answersOn);
      return;
    }
    if (typing || alt) return;
    if (k === '/') { e.preventDefault(); openPalette(); }
    else if (k.toLowerCase() === 'd') { e.preventDefault(); toggleTheme(); }
    else if (k === '?') { e.preventDefault(); help.classList.contains('open') ? closeHelp() : openHelp(); }
    else if (k === ']') { e.preventDefault(); stepPage(1); }
    else if (k === '[') { e.preventDefault(); stepPage(-1); }
  });
  document.addEventListener('keyup', e => {
    const which = e.code === 'KeyT' || e.key.toLowerCase() === 't' ? 't' : e.code === 'KeyA' || e.key.toLowerCase() === 'a' ? 'a' : '';
    if (!which || !held[which]) return;
    const dur = performance.now() - held[which];
    held[which] = 0;
    if (dur > HOLD_MS) { // press-and-hold = momentary peek
      if (which === 't') setEn(!document.body.classList.contains('en-on'));
      else setAnswers(!answersOn);
    }
  });
  window.addEventListener('blur', () => { held.t = held.a = 0; });

  /* ───────────── Mobile nav ───────────── */
  $('#menu-btn').addEventListener('click', () => document.body.classList.toggle('nav-open'));
  $('#side-nav').addEventListener('click', e => { if (e.target.closest('a')) document.body.classList.remove('nav-open'); });

  /* ───────────── Export / import ───────────── */
  $('#export-btn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `grammaire-progression-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  const importInput = $('#import-file');
  $('#import-btn').addEventListener('click', () => importInput.click());
  importInput.addEventListener('change', async () => {
    const f = importInput.files[0]; if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      Object.assign(store.answers, data.answers || {});
      Object.assign(store.notes, data.notes || {});
      save(true);
      if (currentCh != null) { hydrate(); $$('.blank', content).forEach(updateBlank); }
      updateProgress();
    } catch (err) { alert('Fichier invalide.'); }
    importInput.value = '';
  });

  /* ───────────── Boot ───────────── */
  prepare();
  renderSidebar();
  if (store.en) { document.body.classList.add('en-on'); $('#tg-en').setAttribute('aria-pressed', 'true'); }
  route();
  window.addEventListener('resize', () => { if (currentCh != null) $$('.blank.line textarea', content).forEach(autosize); });
  window.__gpf = { ANS, INDEX, store, norm, stateOf }; // for debugging / tests
})();
