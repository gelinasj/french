/* Grammaire progressive — quiet paginated reader with full bilingual UI & split view. */
(() => {
  'use strict';

  const B = window.BOOK;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const content = $('#content');

  const GIST_FILE = B.gistFile || 'grammaire-progression.json';
  const GIST_DESC = B.gistDesc || 'Grammaire progressive du français — progression';

  /* ───────────── Bilingual UI strings (every non-book word translates with T) ───────────── */
  const UI = {
    brand:        { fr: 'Grammaire progressive', en: 'Progressive Grammar' },
    brandTip:     { fr: 'Sommaire (Contents)', en: 'Table of contents' },
    level:        B.level || { fr: 'Niveau intermédiaire', en: 'Intermediate level' },
    chapters:     { fr: 'Chapitres', en: 'Chapters' },
    chaptersTip:  { fr: 'Ouvrir les chapitres (Open chapters)', en: 'Open chapters' },
    chapter:      { fr: 'Chapitre', en: 'Chapter' },
    translate:    { fr: 'Traduction', en: 'English' },
    translateTip: { fr: 'Traduction anglaise — T (Show English, hold to peek)', en: 'Hide English translation (T, hold to peek)' },
    answers:      { fr: 'Réponses', en: 'Answers' },
    answersTip:   { fr: 'Afficher les réponses — A (Show answers, hold to peek)', en: 'Hide answers (A, hold to peek)' },
    themeDark:    { fr: 'Sombre', en: 'Dark' },
    themeLight:   { fr: 'Clair', en: 'Light' },
    themeTip:     { fr: 'Thème clair / sombre — D (Light / dark theme)', en: 'Switch light / dark theme (D)' },
    saved:        { fr: 'Enregistré', en: 'Saved' },
    jump:         { fr: 'Aller à…', en: 'Jump to…' },
    jumpTip:      { fr: 'Aller à un chapitre ou exercice — ⌘K (Jump to…)', en: 'Jump to a chapter, lesson, or exercise (⌘K)' },
    shortcuts:    { fr: 'Raccourcis', en: 'Shortcuts' },
    shortcutsTip: { fr: 'Raccourcis clavier — ? (Keyboard shortcuts)', en: 'Keyboard shortcuts (?)' },
    prev:         { fr: 'Précédent', en: 'Previous' },
    next:         { fr: 'Suivant', en: 'Next' },
    contents:     { fr: 'Sommaire', en: 'Contents' },
    resume:       { fr: 'Reprendre là où vous vous êtes arrêté', en: 'Resume where you left off' },
    seeAlso:      { fr: 'Voir aussi', en: 'See also' },
    showAns:      { fr: 'Réponses', en: 'Answers' },
    showAnsTip:   { fr: 'Afficher les réponses (Show answers)', en: 'Show/hide answers for this exercise' },
    clear:        { fr: 'Effacer', en: 'Clear' },
    clearTip:     { fr: 'Effacer vos réponses (Clear your answers)', en: 'Clear your answers for this exercise' },
    confirm:      { fr: 'Confirmer ?', en: 'Confirm?' },
    answerTag:    { fr: 'Corrigé', en: 'Answer' },
    sampleTag:    { fr: 'Suggestion', en: 'Sample' },
    lesson:       { fr: 'Leçon', en: 'Lesson' },
    exercises:    { fr: 'Exercices', en: 'Exercises' },
    exercise:     { fr: 'Exercice', en: 'Exercise' },
    point:        { fr: 'Point', en: 'Topic' },
    recapTip:     { fr: 'Exercice récapitulatif (Review exercise)', en: 'Review exercise (combining earlier points)' },
    freeTip:      { fr: 'Production libre ou guidée (Open / creative exercise)', en: 'Open / creative exercise' },
    warnTip:      { fr: 'Mise en garde (Watch out)', en: 'Watch out' },
    noteTip:      { fr: 'Remarque phonétique (Pronunciation note)', en: 'Pronunciation note' },
    palPlaceholder:{ fr: 'Chapitre, leçon, exercice…', en: 'Chapter, lesson, exercise…' },
    palEmpty:     { fr: 'Aucun résultat', en: 'No matches' },
    palNav:       { fr: 'naviguer', en: 'navigate' },
    palOpen:      { fr: 'ouvrir', en: 'open' },
    palClose:     { fr: 'fermer', en: 'close' },
    helpNote:     { fr: 'Appuyez brièvement sur T ou A pour basculer ; maintenez la touche pour un aperçu momentané.',
                    en: 'Tap T or A to toggle; press and hold either key for a momentary peek that disappears on release.' },
    homeNote:     { fr: 'Votre progression est enregistrée dans ce navigateur. Utilisez « Synchroniser » pour la sauvegarder automatiquement sur GitHub Gist.',
                    en: 'Your progress is saved in this browser. Use “Sync” in the menu to back it up automatically to GitHub Gist.' },
    sync:         { fr: 'Synchroniser', en: 'Sync' },
    syncTip:      { fr: 'Synchronisation automatique via GitHub Gist (Auto-sync via GitHub Gist)', en: 'Automatic cloud sync via private GitHub Gist' },
    syncTitle:    { fr: 'Synchronisation GitHub Gist', en: 'GitHub Gist Sync' },
    syncLead:     { fr: 'Synchronisez automatiquement vos réponses et notes entre vos appareils grâce à un Gist secret sur votre compte GitHub.',
                    en: 'Automatically sync your answers and notes across devices using a Secret Gist on your GitHub account.' },
    syncStep1:    { fr: 'Créez un jeton GitHub avec uniquement la portée <code>gist</code> (sans expiration si vous le souhaitez) :',
                    en: 'Create a GitHub token with only the <code>gist</code> scope (choose No expiration if you’d like):' },
    syncCreateTok:{ fr: 'Créer un jeton GitHub (portée gist) ↗', en: 'Create GitHub token (gist scope) ↗' },
    syncStep2:    { fr: `Collez le jeton ci-dessous. Le site retrouve ou crée automatiquement le fichier <code>${GIST_FILE}</code>.`,
                    en: `Paste the token below. The site automatically finds or creates <code>${GIST_FILE}</code>.` },
    syncTokPh:    { fr: 'ghp_… ou github_pat_…', en: 'ghp_… or github_pat_…' },
    syncConnect:  { fr: 'Connecter', en: 'Connect' },
    syncConnecting:{ fr: 'Connexion…', en: 'Connecting…' },
    syncNow:      { fr: 'Synchroniser maintenant', en: 'Sync now' },
    syncSyncing:  { fr: 'Synchronisation…', en: 'Synchronizing…' },
    syncSynced:   { fr: 'Synchronisé', en: 'Synced' },
    syncOffline:  { fr: 'Hors ligne (enregistré localement)', en: 'Offline (saved locally)' },
    syncErrShort: { fr: 'Erreur de synchro', en: 'Sync error' },
    syncDisconnect:{ fr: 'Déconnecter', en: 'Disconnect' },
    syncConnected:{ fr: 'Connecté à GitHub Gist', en: 'Connected to GitHub Gist' },
    syncGistLink: { fr: 'Voir le Gist et l’historique ↗', en: 'View Gist & revision history ↗' },
    syncLast:     { fr: 'Dernière synchronisation', en: 'Last synced' },
    syncNever:    { fr: 'jamais', en: 'never' },
    syncAutoNote: { fr: 'Vos réponses se sauvegardent automatiquement après chaque modification et se chargent à l’ouverture sur vos autres appareils. Votre jeton reste uniquement dans ce navigateur.',
                    en: 'Your answers autosave in the background after every edit and load automatically when you open the site on other devices. Your token stays strictly in this browser.' },
    syncPrivNote: { fr: 'Votre jeton n’est enregistré que dans ce navigateur (jamais dans le code ni dans votre Gist).',
                    en: 'Your token is stored only in this browser (never in the site code or your Gist).' },
    syncErrEmpty: { fr: 'Veuillez coller votre jeton GitHub.', en: 'Please paste your GitHub token.' },
    syncErrAuth:  { fr: 'Jeton invalide ou expiré. Vérifiez-le ou créez-en un nouveau.', en: 'Invalid or expired token. Check it or create a new one.' },
    syncErrScope: { fr: 'Ce jeton n’a pas l’autorisation « gist » (ou la limite GitHub est atteinte).', en: 'This token lacks the “gist” permission (or GitHub rate limit was reached).' },
    syncErrNet:   { fr: 'Impossible de joindre GitHub. Vérifiez votre connexion.', en: 'Could not reach GitHub. Check your connection.' },
    scTurn:       { fr: 'Page suivante / précédente', en: 'Next / previous page' },
    scTurnSub:    { fr: '— ou ⌥← / ⌥→ pendant la saisie', en: '— or ⌥← / ⌥→ while typing' },
    scTrans:      { fr: 'Traduction anglaise (gauche / droite)', en: 'English translation (side-by-side + UI)' },
    scHold:       { fr: '— appui long : aperçu', en: '— hold to peek' },
    scAns:        { fr: 'Afficher les réponses', en: 'Show exercise answers' },
    scWhile:      { fr: 'Les mêmes, pendant la saisie', en: 'Same toggles while typing in a blank' },
    scJump:       { fr: 'Aller à un chapitre ou exercice', en: 'Jump to a chapter, lesson, or exercise' },
    scEnter:      { fr: 'Champ suivant', en: 'Next blank' },
    scEsc:        { fr: 'quitte le champ', en: 'leaves the blank' },
    scTheme:      { fr: 'Thème clair / sombre', en: 'Light / dark theme' },
    scHelp:       { fr: 'Afficher cette aide', en: 'Show this help' },
  };

  /* ───────────── Storage ───────────── */
  const STORE_KEY = B.storageKey || 'gpf.v1';
  const SYNC_KEY = B.syncKey || 'gpf.sync.v1';
  const store = (() => {
    const base = { answers: {}, notes: {}, en: false, last: null, meta: { answers: {}, notes: {} }, updatedAt: 0 };
    try {
      const parsed = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
      const s = Object.assign(base, parsed);
      s.answers = s.answers && typeof s.answers === 'object' ? s.answers : {};
      s.notes = s.notes && typeof s.notes === 'object' ? s.notes : {};
      s.meta = s.meta && typeof s.meta === 'object' ? s.meta : {};
      s.meta.answers = s.meta.answers && typeof s.meta.answers === 'object' ? s.meta.answers : {};
      s.meta.notes = s.meta.notes && typeof s.meta.notes === 'object' ? s.meta.notes : {};
      if (!s.theme && B.sharedThemeKey) {
        try {
          const shared = JSON.parse(localStorage.getItem(B.sharedThemeKey) || '{}');
          if (shared.theme === 'light' || shared.theme === 'dark') s.theme = shared.theme;
        } catch {}
      }
      return s;
    } catch { return base; }
  })();
  const langNow = () => document.body.classList.contains('en-on') ? 'en' : 'fr';
  const U = k => UI[k][langNow()];

  let saveTimer;
  let onLocalSave = null;
  function writeLocal() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); }
    catch (e) { console.warn('save failed', e); }
  }
  function save(flash, opts = {}) {
    if (!opts.silent) store.updatedAt = Date.now();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      writeLocal();
      if (flash) flashSaved('saved');
    }, 200);
    if (!opts.noSync && onLocalSave) onLocalSave(!!flash);
  }
  let savedTimer;
  let savedKey = 'saved';
  function flashSaved(key = 'saved', persist = false, isErr = false) {
    const el = $('#saved');
    if (!el) return;
    savedKey = key;
    el.dataset.ui = key;
    el.textContent = U(key);
    el.classList.toggle('err', !!isErr);
    el.classList.add('on');
    clearTimeout(savedTimer);
    if (!persist) {
      savedTimer = setTimeout(() => {
        el.classList.remove('on');
      }, key === 'syncSynced' ? 1400 : 900);
    }
  }

  /* ───────────── Text helpers ───────────── */
  const T = (v, lang) => v == null ? '' : typeof v === 'string' ? v : (v[lang] ?? v.fr ?? '');
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const frTypo = s => s
    .replace(/ ([?!;»])/g, '\u202F$1')
    .replace(/ :/g, '\u00A0:')
    .replace(/« /g, '«\u00A0');
  const plain = s => String(s || '')
    .replace(/\[\[_?~?&?(?:#\S+\s+)?([^\]|]*)[^\]]*\]\]/g, '…')
    .replace(/\{\{(.*?)\}\}/g, '$1')
    .replace(/\*+/g, '').replace(/<[^>]+>/g, '').replace(/\n/g, ' ');

  function emphasis(s) {
    const stack = [];
    const tag = { i: ['<i>', '</i>'], b: ['<b>', '</b>'] };
    const toggle = t => {
      const at = stack.lastIndexOf(t);
      if (at === -1) { stack.push(t); return tag[t][0]; }
      const above = stack.splice(at);
      let out = above.slice().reverse().map(x => tag[x][1]).join('');
      above.slice(1).forEach(x => { stack.push(x); out += tag[x][0]; });
      return out;
    };
    const out = s.replace(/\*{1,3}/g, run => {
      if (run.length === 1) return toggle('i');
      if (run.length === 2) return toggle('b');
      const bi = stack.includes('b'), ii = stack.includes('i');
      if (bi && ii) return stack[stack.length - 1] === 'b' ? toggle('b') + toggle('i') : toggle('i') + toggle('b');
      if (bi) return toggle('b') + toggle('i');
      if (ii) return toggle('i') + toggle('b');
      return toggle('i') + toggle('b');
    });
    return out + stack.reverse().map(x => tag[x][1]).join('');
  }

  /* ───────────── Blanks & Answer Registry ───────────── */
  const ANS = {};        // key -> { alts, open, line, prev?, next?, group? }
  const GROUPS = {};     // set group -> keys
  const CH_KEYS = {};    // chapter n -> graded keys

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
    if (link && ctx.lastKey) { ANS[key].prev = ctx.lastKey; ANS[ctx.lastKey].next = key; }
    ctx.lastKey = key;
    if (group) { ANS[key].group = group; (GROUPS[group] = GROUPS[group] || []).push(key); }
    if (!open) (CH_KEYS[ctx.ch.n] = CH_KEYS[ctx.ch.n] || []).push(key);
    const shown = esc(frTypo(alts[0] || ''));
    const cls = `blank${line ? ' line' : ''}${open ? ' open' : ''}`;
    const tagAttr = `data-tag-kind="${open ? 'sample' : 'answer'}" data-tag="${open ? UI.sampleTag.fr : UI.answerTag.fr}"`;
    if (line) {
      return `<span class="${cls}" data-key="${key}"><textarea rows="1" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="Answer"></textarea><span class="ans" ${tagAttr}>${shown}</span></span>`;
    }
    const w = Math.max(3, ...alts.map(a => a.length)) + 1.5;
    return `<span class="${cls}" data-key="${key}" data-w="${w}"><input type="text" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" aria-label="Answer" style="width:${w}ch"><span class="ans" ${tagAttr}>${shown}</span></span>`;
  }
  function gap(inner) {
    const t = inner.replace(/^_?~?&?/, '').replace(/^#\S+\s+/, '').split('|')[0].trim();
    return t ? `<span class="gap">${t}</span>` : '<span class="gap">…</span>';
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
  const iconHtml = b => b.icon
    ? `<span class="block-icon" data-tip="${b.icon === 'warn' ? 'warnTip' : 'noteTip'}" title="${UI[b.icon === 'warn' ? 'warnTip' : 'noteTip'].fr}">${ICON[b.icon] || ''}</span>`
    : '';

  /* ───────────── Single-language block renderer (used independently for Left=FR and Right=EN) ───────────── */
  function mEn(v, tag = 'div') {
    if (!v || typeof v === 'string') return '';
    const en = T(v, 'en');
    if (!en || plain(en) === plain(T(v, 'fr'))) return '';
    return `<${tag} class="m-en" lang="en">${md(en, 'en', {})}</${tag}>`;
  }
  function renderSide(b, lang, ctx) {
    const fn = S[b.t];
    return fn ? fn(b, lang, ctx) : '';
  }
  const renderListSide = (list, lang, ctx) => (list || []).map(b => renderSide(b, lang, ctx)).join('');

  const S = {
    box: (b, l, c) => `<div class="box">${md(T(b, l), l, c)}${l === 'fr' ? mEn(b) : ''}</div>`,
    p: (b, l, c) => `<p class="p">${iconHtml(b)}${md(T(b, l), l, c)}${l === 'fr' ? mEn(b, 'span') : ''}</p>`,
    h: (b, l, c) => `<h3 class="h">${md(T(b, l), l, c)}${l === 'fr' ? mEn(b, 'span') : ''}</h3>`,
    section: (b, l, c) => `<h2 class="h">${md(T(b, l), l, c)}${l === 'fr' ? mEn(b, 'span') : ''}</h2>`,
    li: (b, l, c) => `<div class="li">${iconHtml(b)}${md(T(b, l), l, c)}${l === 'fr' ? mEn(b) : ''}</div>`,
    ex: (b, l, c) => `<div class="ex${b.indent === 0 ? ' indent-0' : b.indent ? ' indent-2' : ''}">${iconHtml(b)}${md(T(b, l), l, c)}${l === 'fr' ? mEn(b) : ''}</div>`,
    label: (b, l, c) => `<div class="label">${md(T(b, l), l, c)}${l === 'fr' ? mEn(b, 'span') : ''}</div>`,
    aside: (b, l, c) => `<div class="aside-note">${md(T(b, l), l, c)}${l === 'fr' ? mEn(b) : ''}</div>`,
    item: (b, l, c) => `<div class="item">${b.n != null ? `<span class="num">${b.n}.</span>` : ''}${iconHtml(b)}${md(T(b, l), l, c)}${l === 'fr' ? mEn(b) : ''}</div>`,
    line: (b, l, c) => `<div class="line">${iconHtml(b)}${md(T(b, l), l, c)}${l === 'fr' ? mEn(b) : ''}</div>`,
    brace: (b, l, c) => `<div class="braces">${b.groups.map(g =>
      `<div class="brace"><div class="lead">${md(T(g.lead, l), l, c)}${l === 'fr' ? mEn(g.lead) : ''}</div><div class="items">${
        g.items.map(it => `<div>${md(T(it, l), l, c)}${l === 'fr' ? mEn(it) : ''}</div>`).join('')}</div></div>`).join('')}</div>`,
    cols: (b, l, c) => {
      const n = b.cols.length;
      const style = `--n:${n}${b.sizes ? `;--cols:${b.sizes}` : ''}`;
      const simple = x => ['item', 'line', 'ex', 'p', 'label'].includes(x.t);
      const len = b.cols[0].length;
      if (n > 1 && len > 1 && b.cols.every(col => col.length === len && col.every(simple))) {
        const order = b.order || (b.cols[0].some(x => x.n != null) && b.cols.slice(1).every(col => col.every(x => x.n == null)) ? 'rows' : 'cols');
        let cells = '';
        for (let r = 0; r < len; r++) b.cols.forEach((col, ci) => {
          cells += `<div class="cell" style="--o:${ci * 100 + r}">${renderSide(col[r], l, c)}</div>`;
        });
        return `<div class="cols rows" data-order="${order}" style="${style}">${cells}</div>`;
      }
      return `<div class="cols" style="${style}">${b.cols.map(col => `<div class="col">${renderListSide(col, l, c)}</div>`).join('')}</div>`;
    },
    table: (b, l, c) => {
      const wide = b.rows[0] && b.rows[0].length >= 5;
      return `<div class="table-wrap"><table class="t${wide ? ' compact' : ''}">${
        b.head ? `<thead><tr>${b.head.map(h => `<th>${md(T(h, l), l, c)}${l === 'fr' ? mEn(h) : ''}</th>`).join('')}</tr></thead>` : ''
      }<tbody>${b.rows.map(r => `<tr>${r.map(v => `<td>${md(T(v, l), l, c)}${l === 'fr' ? mEn(v) : ''}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    },
    frame: (b, l, c) => `<div class="ex-frame">${
      b.title ? `<div class="ex-frame-title">${md(T(b.title, l), l, c)}${l === 'fr' ? mEn(b.title, 'span') : ''}</div>` : ''
    }${renderListSide(b.body, l, c)}</div>`,
    notes: (b, l) => l === 'fr'
      ? `<textarea class="notes" data-note="${esc(b.id)}" data-ph-fr="${esc(T(b.placeholder, 'fr') || 'Vos notes…')}" data-ph-en="${esc(T(b.placeholder, 'en') || 'Your notes…')}" rows="${b.rows || 2}" spellcheck="false" placeholder="${esc(T(b.placeholder, 'fr') || 'Vos notes…')}"></textarea>`
      : `<div class="fine" style="padding:6px 0;font-style:italic">${esc(T(b.placeholder, 'en') || 'Your notes…')}</div>`,
    refs: (b, l, c) => `<div class="refs"><span class="lbl">${UI.seeAlso[l]}</span>${b.items.map(r => {
      // Strip printed page numbers (", p. 12-14" / ", pp. 12–14") from refs when linking internally, keep clean text
      const txt = md(T(r, l), l, c);
      if (r.to && PAGE_SCREEN[r.to]) {
        const s = PAGE_SCREEN[r.to];
        return `<a class="ref" href="#/${s.ch}/${s.n}">${txt.replace(/,\s*pp?\.\s*[\d–-]+(?:\s*(?:et|and)\s*\d+)?/gi, '')}</a>`;
      }
      return `<span class="ref">${txt}</span>`;
    }).join('')}</div>`,
    img: (b, l) => `<figure class="img"><img src="${esc((B.assetBase || '') + b.src)}" alt="${esc(T(b.alt, l))}" loading="lazy">${b.caption ? `<figcaption>${esc(T(b.caption, l))}${l === 'fr' ? mEn(b.caption, 'span') : ''}</figcaption>` : ''}</figure>`,
  };

  /* ───────────── Screen pagination & index ───────────── */
  const SCREENS = [];       // flat ordered list of all screens across chapters
  const CH_SCREENS = {};    // ch.n -> screens in that chapter
  const PAGE_SCREEN = {};   // 'p8' -> first screen of that page (for cross-refs)
  const EX_SCREEN = {};     // 'p9e1' -> screen containing that exercise
  const INDEX = [];         // command palette entries

  function splitBlocks(list) {
    const out = [[]];
    for (const b of list || []) {
      if (b.t === 'break') { if (out[out.length - 1].length) out.push([]); }
      else out[out.length - 1].push(b);
    }
    return out.filter(g => g.length);
  }

  function renderBlockRow(b, ctx) {
    if (b.t === 'exercise') {
      const exCtx = Object.assign({}, ctx, { ex: b.id, n: 0, lastKey: null });
      const frBody = renderListSide(b.body, 'fr', exCtx);
      const enBody = renderListSide(b.body, 'en', exCtx);
      const head = (l, tools) => `<div class="ex-head">
        <span class="ex-no${b.recap ? ' recap' : ''}" data-tip="${b.recap ? 'recapTip' : ''}" title="${b.recap ? UI.recapTip.fr : ''}">${b.n}</span>
        ${b.free ? `<span class="ex-free" data-tip="freeTip" title="${UI.freeTip.fr}">»</span>` : ''}
        <div class="ex-instr">${md(T(b.instr, l), l, exCtx)}${l === 'fr' ? mEn(b.instr) : ''}</div>
        ${tools ? `<div class="ex-tools">
          <button data-act="reveal" data-ui="showAns" data-tip="showAnsTip"><span class="u-lbl">Réponses</span></button>
          <button data-act="clear" data-ui="clear" data-tip="clearTip"><span class="u-lbl">Effacer</span></button>
        </div>` : ''}
      </div>`;
      return `<section class="exercise split row row-exercise" id="${b.id}">
        <div class="fr" lang="fr">${head('fr', true)}${frBody}</div>
        <div class="en" lang="en">${head('en', false)}${enBody}</div>
      </section>`;
    }
    const kind = b.t === 'h' ? 'row-h' : b.t === 'box' ? 'row-box' : b.t === 'ex' ? 'row-ex' : b.t === 'refs' ? 'row-refs' : '';
    const fr = renderSide(b, 'fr', ctx);
    const en = renderSide(b, 'en', ctx);
    return `<div class="split row ${kind}"><div class="fr" lang="fr">${fr}</div><div class="en" lang="en">${en}</div></div>`;
  }

  function prepare() {
    // Pass 1: build screen list so PAGE_SCREEN is populated before rendering refs
    B.chapters.forEach(ch => {
      CH_SCREENS[ch.n] = [];
      let n = 0;
      INDEX.push({ kind: 'chapter', fr: plain(T(ch.title, 'fr')), en: plain(T(ch.title, 'en')), ch: ch.n, href: `#/${ch.n}/1` });
      ch.pages.map(num => B.pages[num]).filter(Boolean).forEach(p => {
        const chunks = splitBlocks(p.blocks);
        chunks.forEach((blocks, ci) => {
          n++;
          const scr = {
            ch: ch.n,
            n,
            globalIdx: SCREENS.length,
            chapter: ch,
            page: p,
            part: ci,
            parts: chunks.length,
            blocks,
            hasExercises: blocks.some(b => b.t === 'exercise'),
            isFirstOfCh: n === 1,
          };
          if (ci === 0) PAGE_SCREEN[p.id] = scr;
          SCREENS.push(scr);
          CH_SCREENS[ch.n].push(scr);
          if (ci === 0 && p.kind === 'lesson') {
            INDEX.push({ kind: 'lesson', fr: plain(T(p.title, 'fr')), en: plain(T(p.title, 'en')), ch: ch.n, href: `#/${ch.n}/${n}` });
          }
          blocks.forEach(b => {
            if (b.t === 'exercise') {
              EX_SCREEN[b.id] = scr;
              INDEX.push({ kind: 'exercise', n: b.n, fr: plain(T(b.instr, 'fr')), en: plain(T(b.instr, 'en')), ch: ch.n, href: `#/${ch.n}/${n}` });
            } else if (b.t === 'h') {
              INDEX.push({ kind: 'point', fr: plain(T(b, 'fr')), en: plain(T(b, 'en')), ch: ch.n, href: `#/${ch.n}/${n}` });
            }
          });
        });
      });
    });

    // Pass 2: pre-render each screen's HTML (clean split rows)
    const chKicker = (ch, l) => typeof ch.n === 'number' ? `${UI.chapter[l]} ${ch.n}` : T(ch.label, l);
    SCREENS.forEach(scr => {
      const ctx = { ch: scr.chapter, page: scr.page, ex: `${scr.page.id}x`, n: 0, lastKey: null };
      const ch = scr.chapter, p = scr.page;
      const headFr = `<div class="screen-head">
        ${scr.isFirstOfCh
          ? `<div class="kicker">${chKicker(ch, 'fr')}</div><h1>${md(T(ch.title, 'fr'), 'fr', {})}${mEn(ch.title, 'span')}</h1><h2>${md(T(p.title, 'fr'), 'fr', {})}${mEn(p.title, 'span')}</h2>`
          : `<h2>${md(T(p.title, 'fr'), 'fr', {})}${mEn(p.title, 'span')}</h2>`}
      </div>`;
      const headEn = `<div class="screen-head">
        ${scr.isFirstOfCh
          ? `<div class="kicker">${chKicker(ch, 'en')}</div><h1>${md(T(ch.title, 'en'), 'en', {})}</h1><h2>${md(T(p.title, 'en'), 'en', {})}</h2>`
          : `<h2>${md(T(p.title, 'en'), 'en', {})}</h2>`}
      </div>`;
      scr.html = `<div class="split row row-head"><div class="fr" lang="fr">${headFr}</div><div class="en" lang="en">${headEn}</div></div>`
        + scr.blocks.map(b => renderBlockRow(b, ctx)).join('');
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
    const partner = a.prev || a.next;
    const pv = partner ? (store.answers[partner] || '') : '';
    if (pv.trim()) {
      const pi = matchIdx(partner, pv);
      if (pi.length && !idx.some(i => pi.includes(i))) return 'bad';
    }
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

  /* ───────────── Inputs ───────────── */
  const measureCtx = document.createElement('canvas').getContext('2d');
  function autosize(t) {
    const cs = getComputedStyle(t);
    measureCtx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const longest = Math.max(0, ...t.value.split('\n').map(l => measureCtx.measureText(l).width));
    const a = ANS[t.parentElement.dataset.key];
    const cap = document.body.classList.contains('en-on') ? 380 : 480;
    const target = a && a.alts[0] ? Math.min(measureCtx.measureText(a.alts[0]).width * 1.04, cap) : 140;
    t.style.width = Math.ceil(Math.max(longest, target, 84) + 14) + 'px';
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
      const next = store.answers[el.dataset.key] || '';
      if (f.value !== next) f.value = next;
      if (f.tagName === 'INPUT') sizeInput(f);
    });
    $$('textarea.notes', content).forEach(t => {
      const next = store.notes[t.dataset.note] || '';
      if (t.value !== next) t.value = next;
    });
    requestAnimationFrame(() => $$('.blank.line textarea', content).forEach(autosize));
  }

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

  content.addEventListener('input', e => {
    const t = e.target;
    const bl = t.closest('.blank');
    if (bl) {
      const v = t.value;
      const now = Date.now();
      if (v) store.answers[bl.dataset.key] = v; else delete store.answers[bl.dataset.key];
      store.meta.answers[bl.dataset.key] = now;
      if (t.tagName === 'INPUT') sizeInput(t); else autosize(t);
      updateBlank(bl);
      const a = ANS[bl.dataset.key];
      [a && a.prev, a && a.next, ...(a && a.group ? GROUPS[a.group] : [])].filter(Boolean).forEach(k => {
        const other = content.querySelector(`.blank[data-key="${k}"]`);
        if (other) updateBlank(other);
      });
      save(true);
    } else if (t.matches('textarea.notes')) {
      const now = Date.now();
      if (t.value) store.notes[t.dataset.note] = t.value; else delete store.notes[t.dataset.note];
      store.meta.notes[t.dataset.note] = now;
      save(true);
    }
  });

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
      setRevealed(ex, !ex.classList.contains('revealed'));
    } else if (btn.dataset.act === 'clear') {
      const lbl = btn.querySelector('.u-lbl');
      if (btn.dataset.confirm !== '1') {
        btn.dataset.confirm = '1';
        lbl.textContent = U('confirm');
        setTimeout(() => { btn.dataset.confirm = ''; lbl.textContent = U('clear'); }, 2500);
        return;
      }
      btn.dataset.confirm = '';
      lbl.textContent = U('clear');
      const now = Date.now();
      ex.querySelectorAll('.blank').forEach(bl => {
        const f = bl.querySelector('input,textarea');
        f.value = ''; delete store.answers[bl.dataset.key];
        store.meta.answers[bl.dataset.key] = now;
        if (f.tagName === 'INPUT') sizeInput(f); else autosize(f);
        updateBlank(bl);
      });
      ex.querySelectorAll('textarea.notes').forEach(t => {
        t.value = ''; delete store.notes[t.dataset.note];
        store.meta.notes[t.dataset.note] = now;
      });
      save(true);
    }
  });

  /* ───────────── Full UI translation sync ───────────── */
  let renderSyncModal = null;
  function syncUI() {
    const l = langNow();
    $$('[data-ui]').forEach(el => {
      const k = el.dataset.ui;
      let text = '';
      if (k === 'theme') text = document.documentElement.dataset.theme === 'dark' ? UI.themeLight[l] : UI.themeDark[l];
      else if (UI[k]) text = UI[k][l];
      const lbl = el.querySelector('.u-lbl');
      if (lbl) lbl.textContent = text;
      else el.textContent = text;
    });
    $$('[data-tip]').forEach(el => {
      const k = el.dataset.tip;
      if (k && UI[k]) el.title = UI[k][l];
    });
    $$('textarea.notes', content).forEach(t => {
      t.placeholder = l === 'en' ? t.dataset.phEn : t.dataset.phFr;
    });
    $$('.blank .ans[data-tag-kind]', content).forEach(el => {
      el.dataset.tag = el.dataset.tagKind === 'sample' ? UI.sampleTag[l] : UI.answerTag[l];
    });
    // Sidebar chapter titles
    $$('#side-nav .ch-link').forEach(a => {
      const ch = B.chapters.find(c => String(c.n) === a.dataset.ch);
      if (ch) {
        a.querySelector('.lbl').innerHTML = md(T(ch.title, l), l, {});
        a.title = l === 'fr' ? plain(T(ch.title, 'en')) : plain(T(ch.title, 'fr'));
      }
    });
    // Palette + help + sync strings
    $('#palette-q').placeholder = UI.palPlaceholder[l];
    $('#palette-foot').innerHTML = `<span><kbd>↑</kbd> <kbd>↓</kbd> ${UI.palNav[l]}</span><span><kbd>↵</kbd> ${UI.palOpen[l]}</span><span><kbd>Esc</kbd> ${UI.palClose[l]}</span>`;
    $('#help-title').textContent = UI.shortcuts[l];
    $('#help-body').innerHTML = shortcutsHTML();
    $('#help-note').textContent = UI.helpNote[l];
    $('#sync-title').textContent = UI.syncTitle[l];
    if (renderSyncModal && $('#sync').classList.contains('open')) renderSyncModal();
    renderCrumb();
    renderPager();
    if (currentScreen == null) renderHome();
  }

  function shortcutsHTML() {
    const l = langNow();
    return `<dl class="shortcuts">
      <dt><kbd>←</kbd> <kbd>→</kbd></dt><dd>${UI.scTurn[l]} <span>${UI.scTurnSub[l]}</span></dd>
      <dt><kbd>T</kbd></dt><dd>${UI.scTrans[l]} <span>${UI.scHold[l]}</span></dd>
      <dt><kbd>A</kbd></dt><dd>${UI.scAns[l]} <span>${UI.scHold[l]}</span></dd>
      <dt><kbd>⌥T</kbd> <kbd>⌥A</kbd></dt><dd>${UI.scWhile[l]}</dd>
      <dt><kbd>⌘K</kbd> · <kbd>/</kbd></dt><dd>${UI.scJump[l]}</dd>
      <dt><kbd>↵</kbd></dt><dd>${UI.scEnter[l]} <span>· <kbd>Esc</kbd> ${UI.scEsc[l]}</span></dd>
      <dt><kbd>D</kbd></dt><dd>${UI.scTheme[l]}</dd>
      <dt><kbd>?</kbd></dt><dd>${UI.scHelp[l]}</dd>
    </dl>`;
  }

  /* ───────────── Toggles & Scroll Anchoring ───────────── */
  const ANCHOR_SEL = '.item, .line, .ex, .li, .box, .p, .h, .aside-note, .ex-head, .brace, table.t tr, .screen-head';
  function pickScrollAnchor() {
    if (!currentScreen) return null;
    const bar = $('.bar');
    const pager = $('#pager');
    const topEdge = bar ? Math.max(0, bar.getBoundingClientRect().bottom) : 0;
    const botEdge = (pager && pager.style.display !== 'none')
      ? Math.min(window.innerHeight, pager.getBoundingClientRect().top)
      : window.innerHeight;
    const act = document.activeElement;
    if (act && content.contains(act) && act.matches('input, textarea')) {
      const actEl = act.closest('.item, .line') || act;
      const r = actEl.getBoundingClientRect();
      if (r.height > 0 && r.bottom > topEdge && r.top < botEdge) {
        return { el: actEl, top: r.top };
      }
    }
    if (window.scrollY <= 4) return null;
    const focusY = topEdge + Math.max(24, (botEdge - topEdge) * 0.28);
    let best = null;
    let bestDist = Infinity;
    for (const el of $$(ANCHOR_SEL, content)) {
      if (el.closest('.en')) continue;
      const r = el.getBoundingClientRect();
      if (r.height === 0 || r.bottom <= topEdge + 4 || r.top >= botEdge - 4) continue;
      const dist = (r.top <= focusY && r.bottom >= focusY)
        ? 0
        : Math.min(Math.abs(r.top - focusY), Math.abs(r.bottom - focusY));
      if (dist < bestDist) {
        bestDist = dist;
        best = { el, top: r.top };
        if (dist === 0) break;
      }
    }
    return best;
  }
  function restoreScrollAnchor(anchor) {
    if (!anchor || !anchor.el.isConnected) return;
    const delta = anchor.el.getBoundingClientRect().top - anchor.top;
    if (Math.abs(delta) >= 1) window.scrollBy(0, delta);
  }

  let answersOn = false;
  function setEn(on) {
    const anchor = pickScrollAnchor();
    document.body.classList.toggle('en-on', on);
    store.en = on; save();
    $('#tg-en').setAttribute('aria-pressed', on);
    const mEnBtn = $('#m-tg-en');
    if (mEnBtn) mEnBtn.setAttribute('aria-pressed', on);
    syncUI();
    restoreScrollAnchor(anchor);
    requestAnimationFrame(() => {
      $$('.blank.line textarea', content).forEach(autosize);
      restoreScrollAnchor(anchor);
    });
  }
  function setAnswers(on) {
    const anchor = pickScrollAnchor();
    answersOn = on;
    $$('.exercise', content).forEach(ex => setRevealed(ex, on));
    $('#tg-ans').setAttribute('aria-pressed', on);
    const mAnsBtn = $('#m-tg-ans');
    if (mAnsBtn) mAnsBtn.setAttribute('aria-pressed', on);
    restoreScrollAnchor(anchor);
  }
  $('#tg-en').addEventListener('click', () => setEn(!document.body.classList.contains('en-on')));
  $('#tg-ans').addEventListener('click', () => setAnswers(!answersOn));

  /* ───────────── Theme ───────────── */
  const root = document.documentElement;
  const darkMQ = matchMedia('(prefers-color-scheme: dark)');
  function applyTheme(t, animate) {
    if (animate) {
      root.classList.add('theme-anim');
      setTimeout(() => root.classList.remove('theme-anim'), 240);
    }
    root.dataset.theme = t;
    syncUI();
  }
  function toggleTheme() {
    const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    store.theme = t; save();
    applyTheme(t, true);
  }
  darkMQ.addEventListener('change', e => { if (!store.theme) applyTheme(e.matches ? 'dark' : 'light', true); });
  $('#tg-theme').addEventListener('click', toggleTheme);

  /* ───────────── Sidebar (one quiet entry per chapter) ───────────── */
  function renderSidebar() {
    $('#side-nav').innerHTML = B.chapters.map(ch =>
      `<li${typeof ch.n !== 'number' ? ' class="sec-item"' : ''}><a class="ch-link" data-ch="${ch.n}" href="#/${ch.n}/1"><span class="no">${typeof ch.n === 'number' ? ch.n + '.' : (ch.short || '·')}</span><span class="lbl">${md(T(ch.title, 'fr'), 'fr', {})}</span></a></li>`
    ).join('');
  }
  function setActiveChapter(n) {
    let activeEl = null;
    $$('#side-nav .ch-link').forEach(a => {
      const on = n != null && a.dataset.ch === String(n);
      a.classList.toggle('active', on);
      if (on) activeEl = a;
    });
    if (activeEl) activeEl.scrollIntoView({ block: 'nearest' });
  }

  /* ───────────── Crumb, Pager, Home ───────────── */
  let currentScreen = null;

  function renderCrumb() {
    const el = $('#crumb');
    if (!currentScreen) { el.innerHTML = ''; return; }
    const l = langNow();
    const total = CH_SCREENS[currentScreen.ch].length;
    const ch = currentScreen.chapter;
    const prefix = typeof ch.n === 'number' ? `${UI.chapter[l]} ${ch.n}` : T(ch.label, l);
    const shortPrefix = typeof ch.n === 'number' ? `Ch. ${ch.n}` : (ch.short && ch.short !== '·' ? ch.short : T(ch.label, l));
    el.innerHTML = `<span class="crumb-full">${esc(`${prefix} · ${plain(T(ch.title, l))}  (${currentScreen.n}/${total})`)}</span>`
      + `<span class="crumb-m">${esc(`${shortPrefix} · ${currentScreen.n}/${total}`)}</span>`;
  }

  function renderPager() {
    const el = $('#pager');
    if (!currentScreen) { el.innerHTML = ''; el.style.display = 'none'; return; }
    el.style.display = 'flex';
    const l = langNow();
    const prev = SCREENS[currentScreen.globalIdx - 1];
    const next = SCREENS[currentScreen.globalIdx + 1];
    const total = CH_SCREENS[currentScreen.ch].length;
    const enOn = document.body.classList.contains('en-on');
    el.innerHTML = `
      ${prev ? `<a class="pg-nav pg-prev" href="#/${prev.ch}/${prev.n}" data-tip="prev" title="${UI.prev.en}" aria-label="${UI.prev[l]}"><span class="pg-arr" aria-hidden="true">←</span><span class="pg-lbl">${UI.prev[l]}</span> <kbd>←</kbd></a>`
             : `<a class="pg-nav pg-prev" href="#/" aria-label="${UI.contents[l]}"><span class="pg-arr" aria-hidden="true">←</span><span class="pg-lbl">${UI.contents[l]}</span></a>`}
      <span class="pager-mid">${currentScreen.n} / ${total}</span>
      <div class="m-dock">
        <button type="button" class="m-pill" id="m-tg-en" aria-pressed="${enOn}" data-m-act="en">${UI.translate[l]}</button>
        ${currentScreen.hasExercises ? `<button type="button" class="m-pill" id="m-tg-ans" aria-pressed="${answersOn}" data-m-act="ans">${UI.answers[l]}</button>` : ''}
      </div>
      ${next ? `<a class="pg-nav pg-next" href="#/${next.ch}/${next.n}" data-tip="next" title="${UI.next.en}" aria-label="${UI.next[l]}"><span class="pg-lbl">${UI.next[l]}</span><span class="pg-arr" aria-hidden="true">→</span> <kbd>→</kbd></a>`
             : `<span class="pg-nav pg-next dis" aria-disabled="true"><span class="pg-lbl">${UI.next[l]}</span><span class="pg-arr" aria-hidden="true">→</span></span>`}`;
  }

  const filled = keys => (keys || []).filter(k => (store.answers[k] || '').trim()).length;

  function renderHome() {
    const l = langNow();
    const last = store.last && parseScreenHash(store.last) ? store.last : null;
    content.innerHTML = `
      <h1 class="home-title">${T(B.title, l)}</h1>
      <p class="home-sub">${UI.level[l]} · CLE International</p>
      ${last ? `<a class="home-resume" href="${last}">${UI.resume[l]} →</a>` : ''}
      <ul class="home-list">${B.chapters.map(ch => {
        const keys = CH_KEYS[ch.n] || [];
        const pct = keys.length ? `${Math.round(100 * filled(keys) / keys.length)} %` : '';
        return `<li><a href="#/${ch.n}/1">
          <span class="n">${typeof ch.n === 'number' ? ch.n : (ch.short || '·')}</span>
          <span class="t">${md(T(ch.title, l), l, {})}<small>${md(T(ch.title, l === 'fr' ? 'en' : 'fr'), l === 'fr' ? 'en' : 'fr', {})}</small></span>
          <span class="p">${pct}</span>
        </a></li>`;
      }).join('')}</ul>
      <p class="fine">${UI.homeNote[l]}</p>`;
  }

  /* ───────────── Router ───────────── */
  function parseScreenHash(raw) {
    const h = decodeURIComponent((raw || '').replace(/^#\/?/, ''));
    if (!h) return null;
    const [a, b] = h.split('/');
    if (b && EX_SCREEN[b]) return EX_SCREEN[b];
    if (b && PAGE_SCREEN[b]) return PAGE_SCREEN[b];
    if (EX_SCREEN[a]) return EX_SCREEN[a];
    if (PAGE_SCREEN[a]) return PAGE_SCREEN[a];
    const chKey = /^\d+$/.test(a) ? +a : a;
    if (CH_SCREENS[chKey]) {
      const list = CH_SCREENS[chKey];
      const idx = b && /^\d+$/.test(b) ? Math.min(list.length, Math.max(1, +b)) - 1 : 0;
      return list[idx];
    }
    return null;
  }

  let booted = false;
  let flushSync = null;
  function route() {
    document.body.classList.remove('nav-open');
    if (booted && flushSync) flushSync();
    const scr = parseScreenHash(location.hash);
    if (!scr) {
      currentScreen = null;
      setActiveChapter(null);
      renderHome();
      renderCrumb();
      renderPager();
      document.title = T(B.title, langNow());
      window.scrollTo(0, 0);
      return;
    }
    currentScreen = scr;
    content.innerHTML = scr.html;
    hydrate();
    if (answersOn) $$('.exercise', content).forEach(ex => setRevealed(ex, true));
    setActiveChapter(scr.ch);
    syncUI();
    const nextLast = `#/${scr.ch}/${scr.n}`;
    if (store.last !== nextLast) {
      store.last = nextLast;
      save(false, { noSync: !booted });
    }
    document.title = `${plain(T(scr.chapter.title, langNow()))} — ${T(B.title, langNow())}`;
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  function stepScreen(dir) {
    if (!currentScreen) {
      if (dir > 0 && SCREENS[0]) location.hash = `#/${SCREENS[0].ch}/${SCREENS[0].n}`;
      return;
    }
    const target = SCREENS[currentScreen.globalIdx + dir];
    if (target) location.hash = `#/${target.ch}/${target.n}`;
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
    const l = langNow();
    const q = fold(palInput.value.trim());
    const terms = q.split(/\s+/).filter(Boolean);
    palItems = INDEX.filter(x => {
      if (!terms.length) return x.kind !== 'point';
      const hay = fold(`${UI[x.kind].fr} ${UI[x.kind].en} ${x.n || ''} ${x.fr} ${x.en} ch${x.ch}`);
      return terms.every(t => hay.includes(t));
    }).slice(0, 50);
    palSel = 0;
    palList.innerHTML = palItems.length ? palItems.map((x, i) => `
      <li data-i="${i}" class="${i === palSel ? 'sel' : ''}">
        <span class="k">${UI[x.kind][l]}${x.n ? ' ' + x.n : ''}</span>
        <span class="x"><b>${esc(l === 'en' ? x.en : x.fr)}</b><i>${esc(l === 'en' ? x.fr : x.en)}</i></span>
      </li>`).join('') : `<div class="palette-empty">${UI.palEmpty[l]}</div>`;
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
  const openHelp = () => help.classList.add('open');
  const closeHelp = () => help.classList.remove('open');
  help.addEventListener('mousedown', e => { if (e.target === help) closeHelp(); });
  $('#help-btn').addEventListener('click', openHelp);

  /* ───────────── GitHub Gist Sync ───────────── */
  const GIST_TOKEN_URL = 'https://github.com/settings/tokens/new?scopes=gist&description=Grammaire+progressive+sync';
  const syncEl = $('#sync');
  const syncBody = $('#sync-body');
  const syncDot = $('#sync-dot');

  const syncCfg = (() => {
    try {
      const c = JSON.parse(localStorage.getItem(SYNC_KEY) || '{}');
      let token = c.token || '';
      if (!token && B.sharedSyncTokenKey) {
        try {
          const shared = JSON.parse(localStorage.getItem(B.sharedSyncTokenKey) || '{}');
          if (shared.token) token = shared.token;
        } catch {}
      }
      return { token, gistId: c.gistId || '', lastSync: c.lastSync || 0 };
    } catch { return { token: '', gistId: '', lastSync: 0 }; }
  })();
  function saveSyncCfg() {
    try {
      if (syncCfg.token) localStorage.setItem(SYNC_KEY, JSON.stringify(syncCfg));
      else localStorage.removeItem(SYNC_KEY);
    } catch (e) { console.warn('sync cfg save failed', e); }
  }

  let syncStatus = syncCfg.token ? 'on' : ''; // '' | 'on' | 'busy' | 'err'
  let syncMsg = { kind: '', key: '' };        // modal inline feedback
  let syncDirty = false;
  let syncTimer = null;
  let syncInFlight = false;
  let syncConnecting = false;
  let syncPending = false;

  function setSyncDot(st) {
    syncStatus = st;
    if (!syncDot) return;
    syncDot.className = `sync-dot${st ? ' ' + st : ''}`;
  }

  function mergeFieldMap(localVals, remoteVals, localTs, remoteTs, localUpd, remoteUpd) {
    const outVals = {};
    const outTs = {};
    let localChanged = false;
    let remoteChanged = false;
    const keys = new Set([
      ...Object.keys(localVals || {}), ...Object.keys(remoteVals || {}),
      ...Object.keys(localTs || {}), ...Object.keys(remoteTs || {})
    ]);
    for (const k of keys) {
      const lv = (localVals && localVals[k]) || '';
      const rv = (remoteVals && remoteVals[k]) || '';
      const lt = (localTs && localTs[k]) || 0;
      const rt = (remoteTs && remoteTs[k]) || 0;
      let chosen = lv;
      let ts = Math.max(lt, rt);
      if (lv === rv) {
        chosen = lv;
      } else if (lt > 0 && rt > 0) {
        chosen = rt > lt ? rv : lv;
      } else if (lt > 0) {
        if (lv !== '') chosen = lv;
        else chosen = (remoteUpd > 0 && lt > remoteUpd) ? '' : rv;
      } else if (rt > 0) {
        if (rv !== '') chosen = rv;
        else chosen = (localUpd > 0 && rt > localUpd) ? '' : lv;
      } else {
        if (lv && !rv) chosen = lv;
        else if (rv && !lv) chosen = rv;
        else chosen = remoteUpd > localUpd ? rv : lv;
      }
      if (chosen) outVals[k] = chosen;
      if (ts > 0) outTs[k] = ts;
      if (chosen !== lv) localChanged = true;
      if (chosen !== rv) remoteChanged = true;
    }
    return { vals: outVals, ts: outTs, localChanged, remoteChanged };
  }

  function mergeStores(local, remote) {
    if (!remote || typeof remote !== 'object') return { localChanged: false, remoteChanged: true };
    const lu = local.updatedAt || 0;
    const ru = remote.updatedAt || 0;
    const ans = mergeFieldMap(local.answers, remote.answers, local.meta?.answers, remote.meta?.answers, lu, ru);
    const nts = mergeFieldMap(local.notes, remote.notes, local.meta?.notes, remote.meta?.notes, lu, ru);
    let localChanged = ans.localChanged || nts.localChanged;
    let remoteChanged = ans.remoteChanged || nts.remoteChanged;

    local.answers = ans.vals;
    local.notes = nts.vals;
    local.meta = { answers: ans.ts, notes: nts.ts };

    if (ru > lu) {
      if (remote.last && remote.last !== local.last) { local.last = remote.last; localChanged = true; }
      if (typeof remote.en === 'boolean' && remote.en !== local.en) { local.en = remote.en; localChanged = true; }
      if ((remote.theme === 'light' || remote.theme === 'dark') && remote.theme !== local.theme) {
        local.theme = remote.theme; localChanged = true;
      }
    } else if (lu > ru) {
      if (local.last !== remote.last || local.en !== remote.en || local.theme !== remote.theme) remoteChanged = true;
    } else {
      if (!local.last && remote.last) { local.last = remote.last; localChanged = true; }
      if (local.last && !remote.last) remoteChanged = true;
    }
    local.updatedAt = Math.max(lu, ru, Date.now());
    return { localChanged, remoteChanged };
  }

  function ghHeaders(token) {
    return {
      'Accept': 'application/vnd.github+json',
      'Authorization': `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
    };
  }
  async function ghReq(url, token, opts = {}) {
    let res;
    try {
      res = await fetch(url, Object.assign({ cache: 'no-store' }, opts, {
        headers: Object.assign(ghHeaders(token), opts.headers || {}),
      }));
    } catch {
      const err = new Error('network'); err.code = 'net'; throw err;
    }
    if (res.status === 401) { const err = new Error('auth'); err.code = 'auth'; throw err; }
    if (res.status === 403) { const err = new Error('scope'); err.code = 'scope'; throw err; }
    if (res.status === 404) { const err = new Error('notfound'); err.code = 'notfound'; throw err; }
    if (!res.ok) { const err = new Error(`http_${res.status}`); err.code = 'net'; throw err; }
    return res.json();
  }

  async function findGist(token) {
    for (let page = 1; page <= 5; page++) {
      const list = await ghReq(`https://api.github.com/gists?per_page=100&page=${page}`, token);
      if (!Array.isArray(list) || !list.length) break;
      const match = list.find(g => g.files && g.files[GIST_FILE]);
      if (match) return match.id;
      if (list.length < 100) break;
    }
    return null;
  }

  async function createGist(token) {
    const data = await ghReq('https://api.github.com/gists', token, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        description: GIST_DESC,
        public: false,
        files: { [GIST_FILE]: { content: JSON.stringify(store, null, 2) } },
      }),
    });
    return data.id;
  }

  async function readGistPayload(token, gistId) {
    const data = await ghReq(`https://api.github.com/gists/${gistId}`, token);
    const file = data.files && data.files[GIST_FILE];
    if (!file) return null;
    let raw = file.content || '';
    if (file.truncated && file.raw_url) {
      const r = await fetch(file.raw_url, { cache: 'no-store' });
      if (!r.ok) { const err = new Error('raw_fetch'); err.code = 'net'; throw err; }
      raw = await r.text();
    }
    try { return JSON.parse(raw); } catch { return null; }
  }

  async function patchGist(token, gistId, keepalive = false) {
    const body = JSON.stringify({
      files: { [GIST_FILE]: { content: JSON.stringify(store, null, 2) } },
    });
    const opts = {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body,
    };
    if (keepalive && body.length < 60000) opts.keepalive = true;
    await ghReq(`https://api.github.com/gists/${gistId}`, token, opts);
  }

  function errKeyOf(err) {
    if (!err) return 'syncErrNet';
    if (err.code === 'auth') return 'syncErrAuth';
    if (err.code === 'scope') return 'syncErrScope';
    return 'syncErrNet';
  }

  function applyPulledStore() {
    writeLocal();
    let langChanged = false;
    if (store.en !== document.body.classList.contains('en-on')) {
      document.body.classList.toggle('en-on', !!store.en);
      $('#tg-en').setAttribute('aria-pressed', store.en ? 'true' : 'false');
      const mEnBtn = $('#m-tg-en');
      if (mEnBtn) mEnBtn.setAttribute('aria-pressed', store.en ? 'true' : 'false');
      langChanged = true;
    }
    if (store.theme && store.theme !== root.dataset.theme) applyTheme(store.theme);
    if (currentScreen) {
      hydrate();
      $$('.blank', content).forEach(updateBlank);
    } else {
      renderHome();
    }
    if (langChanged) {
      syncUI();
      requestAnimationFrame(() => $$('.blank.line textarea', content).forEach(autosize));
    }
  }

  async function pushGist(opts = {}) {
    if (!syncCfg.token || !syncCfg.gistId) return;
    clearTimeout(syncTimer);
    syncTimer = null;
    if (syncInFlight) { syncPending = true; return; }
    syncInFlight = true;
    const wasDirty = syncDirty;
    syncDirty = false;
    setSyncDot('busy');
    if (opts.flash) flashSaved('syncSyncing', true);
    try {
      await patchGist(syncCfg.token, syncCfg.gistId, !!opts.keepalive);
      syncCfg.lastSync = Date.now();
      saveSyncCfg();
      setSyncDot('on');
      if (opts.flash) flashSaved('syncSynced');
    } catch (err) {
      if (err.code === 'notfound') {
        try {
          syncCfg.gistId = await createGist(syncCfg.token);
          syncCfg.lastSync = Date.now();
          saveSyncCfg();
          setSyncDot('on');
          if (opts.flash) flashSaved('syncSynced');
        } catch (err2) {
          syncDirty = syncDirty || wasDirty;
          setSyncDot('err');
          flashSaved(navigator.onLine ? 'syncErrShort' : 'syncOffline', true, true);
          syncMsg = { kind: 'err', key: errKeyOf(err2) };
        }
      } else {
        syncDirty = syncDirty || wasDirty;
        setSyncDot('err');
        flashSaved(navigator.onLine ? 'syncErrShort' : 'syncOffline', true, true);
        syncMsg = { kind: 'err', key: errKeyOf(err) };
      }
    } finally {
      syncInFlight = false;
      if (syncEl.classList.contains('open')) renderSyncModal();
      if (syncPending) {
        syncPending = false;
        pullAndSync({ flash: opts.flash, silentErr: !opts.flash });
      }
    }
  }

  let lastPullAt = 0;
  async function pullAndSync(opts = {}) {
    if (!syncCfg.token) return;
    clearTimeout(syncTimer);
    syncTimer = null;
    if (syncInFlight) { syncPending = true; return; }
    syncInFlight = true;
    lastPullAt = Date.now();
    setSyncDot('busy');
    if (opts.flash) flashSaved('syncSyncing', true);
    let dirtyBeforePatch = false;
    try {
      if (!syncCfg.gistId) {
        const found = await findGist(syncCfg.token);
        syncCfg.gistId = found || await createGist(syncCfg.token);
        saveSyncCfg();
      }
      let remote;
      try {
        remote = await readGistPayload(syncCfg.token, syncCfg.gistId);
      } catch (err) {
        if (err.code === 'notfound') {
          const found = await findGist(syncCfg.token);
          syncCfg.gistId = found || await createGist(syncCfg.token);
          saveSyncCfg();
          remote = found ? await readGistPayload(syncCfg.token, syncCfg.gistId) : null;
        } else {
          throw err;
        }
      }
      const { localChanged, remoteChanged } = mergeStores(store, remote);
      if (localChanged) applyPulledStore();
      else writeLocal();
      if (remoteChanged || syncDirty || !remote) {
        dirtyBeforePatch = syncDirty;
        syncDirty = false;
        await patchGist(syncCfg.token, syncCfg.gistId);
        dirtyBeforePatch = false;
      }
      syncCfg.lastSync = Date.now();
      saveSyncCfg();
      setSyncDot('on');
      syncMsg = opts.fromModal ? { kind: 'ok', key: 'syncSynced' } : { kind: '', key: '' };
      if (opts.flash) flashSaved('syncSynced');
    } catch (err) {
      if (dirtyBeforePatch) syncDirty = true;
      setSyncDot('err');
      syncMsg = { kind: 'err', key: errKeyOf(err) };
      if (opts.flash || !opts.silentErr) {
        flashSaved(navigator.onLine ? 'syncErrShort' : 'syncOffline', true, true);
      }
      if (opts.rethrow) throw err;
    } finally {
      syncInFlight = false;
      if (syncEl.classList.contains('open')) renderSyncModal();
      if (syncPending) {
        syncPending = false;
        pullAndSync({ flash: !!syncDirty, silentErr: !syncDirty });
      }
    }
  }

  function schedulePush(flash) {
    if (!syncCfg.token) return;
    syncDirty = true;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      pullAndSync({ flash });
    }, 2500);
  }
  onLocalSave = flash => schedulePush(flash);
  flushSync = () => {
    if (syncCfg.token && syncDirty) pullAndSync({ silentErr: true });
  };

  const PULL_COOLDOWN_MS = 5000;
  function maybePullOnResume() {
    if (!syncCfg.token || document.hidden || syncInFlight) return;
    if (!syncDirty && Date.now() - lastPullAt < PULL_COOLDOWN_MS) return;
    pullAndSync({ silentErr: true });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (syncCfg.token && syncDirty) {
        writeLocal();
        pushGist({ keepalive: true });
      }
    } else {
      maybePullOnResume();
    }
  });
  window.addEventListener('focus', maybePullOnResume);
  window.addEventListener('pageshow', e => {
    if (e.persisted) maybePullOnResume();
  });
  window.addEventListener('pagehide', () => {
    if (syncCfg.token && syncDirty) {
      writeLocal();
      pushGist({ keepalive: true });
    }
  });
  window.addEventListener('online', () => {
    if (syncCfg.token) pullAndSync({ flash: syncDirty || syncStatus === 'err', silentErr: !syncDirty });
  });

  function formatLastSync(ts, l) {
    if (!ts) return UI.syncNever[l];
    try {
      return new Intl.DateTimeFormat(l === 'fr' ? 'fr-FR' : 'en-US', {
        dateStyle: 'medium', timeStyle: 'short',
      }).format(new Date(ts));
    } catch { return new Date(ts).toLocaleString(); }
  }

  renderSyncModal = function () {
    const l = langNow();
    $('#sync-title').textContent = UI.syncTitle[l];
    const msgHtml = syncMsg.key
      ? `<p class="sync-msg ${syncMsg.kind}">${esc(UI[syncMsg.key][l])}</p>`
      : '';
    if (!syncCfg.token || syncConnecting) {
      syncBody.innerHTML = `
        <p class="sync-lead">${UI.syncLead[l]}</p>
        <ol class="sync-steps">
          <li>${UI.syncStep1[l]}<br><a href="${GIST_TOKEN_URL}" target="_blank" rel="noopener noreferrer">${UI.syncCreateTok[l]}</a></li>
          <li>${UI.syncStep2[l]}</li>
        </ol>
        ${msgHtml}
        <form class="sync-form" id="sync-form">
          <input class="sync-input" id="sync-token" type="password" autocomplete="off" spellcheck="false" placeholder="${esc(UI.syncTokPh[l])}"${syncConnecting ? ' disabled' : ''}>
          <div class="sync-actions">
            <button type="submit" class="sync-primary" id="sync-connect-btn"${syncInFlight || syncConnecting ? ' disabled' : ''}>${syncConnecting ? UI.syncConnecting[l] : UI.syncConnect[l]}</button>
          </div>
        </form>
        <p class="fine">${UI.syncPrivNote[l]}</p>`;
    } else {
      const gistUrl = syncCfg.gistId ? `https://gist.github.com/${encodeURIComponent(syncCfg.gistId)}` : 'https://gist.github.com/';
      syncBody.innerHTML = `
        <div class="sync-meta">
          <div><strong>${UI.syncConnected[l]}</strong></div>
          <div>${UI.syncLast[l]} : ${esc(formatLastSync(syncCfg.lastSync, l))}</div>
          <div><a href="${gistUrl}" target="_blank" rel="noopener noreferrer">${UI.syncGistLink[l]}</a></div>
        </div>
        ${msgHtml}
        <div class="sync-actions" style="margin-bottom:12px">
          <button type="button" class="sync-primary" id="sync-now-btn"${syncInFlight ? ' disabled' : ''}>${syncInFlight ? UI.syncSyncing[l] : UI.syncNow[l]}</button>
          <button type="button" class="sync-danger" id="sync-disconnect-btn">${UI.syncDisconnect[l]}</button>
        </div>
        <p class="fine">${UI.syncAutoNote[l]}</p>`;
    }
  };

  function openSync() {
    syncMsg = { kind: '', key: '' };
    renderSyncModal();
    syncEl.classList.add('open');
    const inp = $('#sync-token');
    if (inp) inp.focus();
  }
  function closeSync() { syncEl.classList.remove('open'); }
  syncEl.addEventListener('mousedown', e => { if (e.target === syncEl) closeSync(); });
  $('#sync-btn').addEventListener('click', openSync);
  $('#saved').addEventListener('click', () => {
    if ($('#saved').classList.contains('err')) openSync();
  });

  syncBody.addEventListener('submit', async e => {
    e.preventDefault();
    const inp = $('#sync-token');
    if (!inp) return;
    const token = inp.value.trim();
    if (!token) {
      syncMsg = { kind: 'err', key: 'syncErrEmpty' };
      renderSyncModal();
      return;
    }
    const prev = Object.assign({}, syncCfg);
    syncCfg.token = token;
    syncCfg.gistId = '';
    syncConnecting = true;
    syncMsg = { kind: '', key: '' };
    renderSyncModal();
    try {
      await pullAndSync({ flash: true, fromModal: true, rethrow: true });
    } catch {
      Object.assign(syncCfg, prev);
      saveSyncCfg();
      setSyncDot(syncCfg.token ? 'on' : '');
    } finally {
      syncConnecting = false;
      renderSyncModal();
    }
  });

  syncBody.addEventListener('click', e => {
    if (e.target.id === 'sync-now-btn') {
      syncMsg = { kind: '', key: '' };
      pullAndSync({ flash: true, fromModal: true });
    } else if (e.target.id === 'sync-disconnect-btn') {
      clearTimeout(syncTimer);
      syncCfg.token = '';
      syncCfg.gistId = '';
      syncCfg.lastSync = 0;
      syncDirty = false;
      saveSyncCfg();
      setSyncDot('');
      const el = $('#saved');
      if (el) { el.classList.remove('on', 'err'); }
      syncMsg = { kind: '', key: '' };
      renderSyncModal();
    }
  });

  /* ───────────── Keyboard ───────────── */
  const isTyping = el => el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
  const held = {};
  const HOLD_MS = 380;
  document.addEventListener('keydown', e => {
    if (pal.classList.contains('open')) return;
    const typing = isTyping(e.target);
    const k = e.key;
    if (syncEl.classList.contains('open')) {
      if (k === 'Escape') closeSync();
      return;
    }
    if ((e.metaKey || e.ctrlKey) && !e.altKey && k.toLowerCase() === 'k') { e.preventDefault(); openPalette(); return; }
    if (k === 'Escape') {
      if (help.classList.contains('open')) closeHelp();
      else if (document.body.classList.contains('nav-open')) document.body.classList.remove('nav-open');
      else if (typing) e.target.blur();
      return;
    }
    if (e.metaKey || e.ctrlKey) return;
    const alt = e.altKey;
    if (alt && (k === 'ArrowRight' || k === 'ArrowLeft')) {
      e.preventDefault();
      stepScreen(k === 'ArrowRight' ? 1 : -1);
      return;
    }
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
    else if (k === '?') { e.preventDefault(); help.classList.contains('open') ? closeHelp() : openHelp(); }
    else if (k.toLowerCase() === 'd') { e.preventDefault(); toggleTheme(); }
    else if (k === 'ArrowRight' || k === ']') { e.preventDefault(); stepScreen(1); }
    else if (k === 'ArrowLeft' || k === '[') { e.preventDefault(); stepScreen(-1); }
  });
  document.addEventListener('keyup', e => {
    const which = e.code === 'KeyT' || e.key.toLowerCase() === 't' ? 't' : e.code === 'KeyA' || e.key.toLowerCase() === 'a' ? 'a' : '';
    if (!which || !held[which]) return;
    const dur = performance.now() - held[which];
    held[which] = 0;
    if (dur > HOLD_MS) {
      if (which === 't') setEn(!document.body.classList.contains('en-on'));
      else setAnswers(!answersOn);
    }
  });
  window.addEventListener('blur', () => { held.t = held.a = 0; });

  /* ───────────── Mobile nav, thumb dock & swipe navigation ───────────── */
  $('#menu-btn').addEventListener('click', () => document.body.classList.toggle('nav-open'));
  $('#nav-close').addEventListener('click', () => document.body.classList.remove('nav-open'));
  const navScrim = $('#nav-scrim');
  if (navScrim) navScrim.addEventListener('click', () => document.body.classList.remove('nav-open'));
  $('#side-nav').addEventListener('click', e => { if (e.target.closest('a')) document.body.classList.remove('nav-open'); });

  // Bottom thumb-bar pills: simple tap toggles
  $('#pager').addEventListener('click', e => {
    const btn = e.target.closest('[data-m-act]');
    if (!btn) return;
    if (btn.dataset.mAct === 'en') setEn(!document.body.classList.contains('en-on'));
    else if (btn.dataset.mAct === 'ans') setAnswers(!answersOn);
  });

  // Mobile horizontal side-swipe between pages (with rubber-band feedback & edge cue)
  (() => {
    const main = $('#main');
    const hint = document.createElement('div');
    hint.className = 'swipe-hint';
    hint.setAttribute('aria-hidden', 'true');
    document.body.appendChild(hint);

    let sx = 0, sy = 0, st = 0, dx = 0, locked = null, tracking = false;
    function canScrollHoriz(el, deltaX) {
      let cur = el;
      while (cur && cur !== main && cur !== document.body) {
        if (cur.scrollWidth > cur.clientWidth + 2) {
          const ov = getComputedStyle(cur).overflowX;
          if (ov === 'auto' || ov === 'scroll') {
            if (deltaX < 0 && cur.scrollLeft + cur.clientWidth < cur.scrollWidth - 2) return true;
            if (deltaX > 0 && cur.scrollLeft > 2) return true;
          }
        }
        cur = cur.parentElement;
      }
      return false;
    }

    main.addEventListener('touchstart', e => {
      if (!currentScreen || e.touches.length !== 1) return;
      if (document.body.classList.contains('nav-open') || $('.overlay.open')) return;
      if (e.target.closest('input, textarea, select')) return;
      const t = e.touches[0];
      // Leave screen edges free for iOS/Android system back-swipe
      if (t.clientX < 22 || t.clientX > window.innerWidth - 22) return;
      sx = t.clientX; sy = t.clientY; st = Date.now(); dx = 0; locked = null; tracking = true;
      content.style.transition = 'none';
    }, { passive: true });

    main.addEventListener('touchmove', e => {
      if (!tracking || e.touches.length !== 1) return;
      const t = e.touches[0];
      const cx = t.clientX - sx;
      const cy = t.clientY - sy;
      if (!locked) {
        if (Math.hypot(cx, cy) < 12) return;
        if (Math.abs(cx) > Math.abs(cy) * 1.35 && !canScrollHoriz(e.target, cx)) {
          locked = 'h';
        } else {
          locked = 'v';
          tracking = false;
          content.style.transition = '';
          return;
        }
      }
      if (locked === 'h') {
        dx = cx;
        const dir = dx < 0 ? 1 : -1;
        const target = SCREENS[currentScreen.globalIdx + dir];
        const damp = target ? 0.32 : 0.1;
        content.style.transform = `translateX(${Math.round(dx * damp)}px)`;
        const l = langNow();
        if (target && Math.abs(dx) > 18) {
          hint.textContent = dir > 0 ? `${UI.next[l]} →` : `← ${UI.prev[l]}`;
          hint.dataset.side = dir > 0 ? 'right' : 'left';
          hint.classList.toggle('ready', Math.abs(dx) >= 56);
          hint.classList.add('show');
        } else {
          hint.classList.remove('show', 'ready');
        }
      }
    }, { passive: true });

    const endSwipe = (canceled) => {
      if (!tracking) return;
      tracking = false;
      hint.classList.remove('show', 'ready');
      if (locked !== 'h') { content.style.transition = ''; content.style.transform = ''; return; }
      const dt = Date.now() - st;
      const dir = dx < 0 ? 1 : -1;
      const target = SCREENS[currentScreen.globalIdx + dir];
      const commit = !canceled && target && (Math.abs(dx) >= 56 || (Math.abs(dx) >= 34 && dt < 260));
      if (commit) {
        content.style.transition = 'transform .14s ease-out, opacity .14s ease-out';
        content.style.transform = `translateX(${dir > 0 ? -36 : 36}px)`;
        content.style.opacity = '0';
        setTimeout(() => {
          content.style.transition = 'none';
          content.style.transform = `translateX(${dir > 0 ? 24 : -24}px)`;
          stepScreen(dir);
          requestAnimationFrame(() => {
            content.style.transition = 'transform .18s ease-out, opacity .18s ease-out';
            content.style.transform = '';
            content.style.opacity = '';
            setTimeout(() => { content.style.transition = ''; }, 200);
          });
        }, 120);
      } else {
        content.style.transition = 'transform .18s ease-out';
        content.style.transform = '';
        setTimeout(() => { content.style.transition = ''; }, 200);
      }
    };
    main.addEventListener('touchend', () => endSwipe(false), { passive: true });
    main.addEventListener('touchcancel', () => endSwipe(true), { passive: true });
  })();

  /* ───────────── Boot ───────────── */
  prepare();
  renderSidebar();
  if (store.en) { document.body.classList.add('en-on'); $('#tg-en').setAttribute('aria-pressed', 'true'); }
  applyTheme(store.theme || (darkMQ.matches ? 'dark' : 'light'));
  setSyncDot(syncCfg.token ? 'on' : '');
  route();
  booted = true;
  if (syncCfg.token) pullAndSync({ silentErr: true });
  window.addEventListener('resize', () => { if (currentScreen) $$('.blank.line textarea', content).forEach(autosize); });
  window.__gpf = { ANS, INDEX, SCREENS, CH_SCREENS, store, norm, stateOf, sync: { cfg: syncCfg, mergeStores, pullAndSync, pushGist } };
})();
