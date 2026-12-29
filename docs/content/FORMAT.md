# Content format

Each **book page** lives in its own file `docs/content/pages/pNNN.js` (NNN = printed book
page number, zero-padded, e.g. `p008.js`). PDF page = book page + 2.

```js
BOOK.page({
  page: 8,                 // printed page number
  chapter: 1,
  kind: 'lesson',          // 'lesson' | 'exercises'
  id: 'p8',                // stable id, used for anchors + saved progress — never change it
  title: { fr: 'Le verbe « être » et le dialogue de base', en: 'The verb “être” and basic dialogue' },
  blocks: [ /* see below */ ]
});
```

`title` = the blue section heading at the top of a lesson page (sentence case, NOT all caps).
For an exercise page use `title: { fr: 'Exercices', en: 'Exercises' }`.

## Text strings

Every user-visible string is a pair `{ fr, en }` (or a plain string when identical in both
languages, e.g. proper names). Strings may contain light markup:

| Markup | Meaning |
|---|---|
| `**bold**` | bold |
| `*italic*` | italic (book examples are usually italic; nesting `*Vous **êtes** de Paris*` works) |
| `\n` | line break |
| `{{text}}` | the book's pre-filled handwritten model answer (blue script) |
| `[[answer]]` | a blank the learner types in. Input width is sized from the answer. |
| `[[a\|b\|c]]` | blank with several accepted answers (first one is shown as "the" answer) |
| `[[_answer]]` | a *full-line* blank (the long answer lines in the book) |
| `[[~sample]]` / `[[_~sample]]` | free / open answer: not graded, `sample` shown as a suggestion |
| `[[_~]]` | open full-line blank with no suggestion |
| `[[&a\|b]]` | blank *linked* to the previous blank: both must use the same alternative index (e.g. `[[nous\|on]] [[&sommes\|est]]`) |
| `[[#g a\|b\|c]]` | blank in set group `g`: any listed answer, but each answer may be used only once in the group (sorting exercises). Put a distinct answer first in each blank. |
| `‿` | liaison mark (e.g. `Vous‿êtes`) |
| raw HTML | allowed sparingly (e.g. `<sup>`) |

In the **English** string, wrap the words that correspond to a French blank in `[[ ]]` too
(e.g. `– Where [[are]] you from?`). In English these render as highlighted words, never inputs.
English uses curly quotes “ ” for quoted French words.

Text must match the book **exactly** (spelling, accents, punctuation, French spacing before
`? ! : ;` and inside « »). Use a normal space before ? ! : ; — the renderer makes it non-breaking.

## Block types

```js
{ t: 'box', fr, en }                        // yellow "encadré" with the key example (lesson top)
{ t: 'p', fr, en }                          // paragraph
{ t: 'h', fr, en }                          // ■ sub-heading (sentence case)
{ t: 'li', fr, en, icon? }                  // • bullet point. icon: 'warn' (⚠) | 'note' (♪)
{ t: 'ex', fr, en, icon?, indent? }         // indented example line(s) (put *italics* in the text)
{ t: 'brace', groups: [                     // "Je suis | anglais. / allemand. ..." constructions
    { lead: {fr,en}, items: [{fr,en}, ...] }, ...   // groups render side by side
  ], icon? }
{ t: 'cols', cols: [[blocks], [blocks]] }   // side-by-side columns of any blocks
{ t: 'table', head: [cell...], rows: [[cell...], ...] }   // cell = string or {fr,en}
{ t: 'refs', items: [ { fr, en, to? } ] }   // cross references at page foot. `to` = 'p12' if
                                            // that page exists in the site, else omit
{ t: 'img', src, alt: {fr,en}, caption? }   // only when an image carries essential information
{ t: 'section', fr, en }                    // second blue section heading on the same page
{ t: 'label', fr, en }                      // small column label ("masculin", "singulier")
{ t: 'aside', fr, en }                      // small shaded rule box beside examples ("Règle générale : …")
{ t: 'break' }                              // screen break so each view fits on one screen without scrolling
```

`ex` accepts `indent: true` for examples indented further than usual.

`cols` accepts an optional `sizes` CSS track list (e.g. `'minmax(0,1fr) minmax(0,1fr) auto'`).
`cols` whose columns are equal-length lists of simple lines (`item`/`line`/`ex`/`p`/`label`) render
as a row-aligned grid. Reading order (English mode, Enter-to-next-blank) is column by column, except
when the first column is numbered `item`s and the others are unnumbered `line`s (paired rows), which
reads row by row. Override with `order: 'rows' | 'cols'`.

Do **not** put exercises inside `cols` (the web column is narrower than the book page): stack them.

### Exercises

```js
{ t: 'exercise', n: 1, id: 'p9e1',
  free: false,            // true when the number has the red » (production libre / guidée)
  recap: false,           // true when the number oval is outlined (exercice récapitulatif)
  instr: { fr: '« Je suis » ou « Vous êtes ». Complétez. Créez d’autres dialogues.', en: '…' },
  body: [ blocks… ]
}
```

Blocks used inside `body`, in addition to all of the above:

```js
{ t: 'item', n: 1, fr, en }              // numbered line "1. …"
{ t: 'line', fr, en }                    // unnumbered line
{ t: 'frame', title?: {fr,en}, body: [blocks] }   // light-blue bordered box with a title tab
{ t: 'notes', id, rows?: 4, placeholder?: {fr,en} } // free writing area (e.g. "Créez d’autres dialogues")
```

Put two-column item layouts in `{ t:'cols', cols:[[items 1-5],[items 6-10]] }`, exactly as in the book.

## Answers

- Every `[[…]]` must contain the correct answer(s). The book's answer key is NOT in the PDF, so
  answers are written by us: be careful and list all reasonable alternatives with `|`.
- Grading is case-insensitive and ignores surrounding spaces, apostrophe style and trailing
  punctuation, but **accents count**.
- If one blank in the book is meant to hold several words, use one blank with the full phrase.
- Free/creative tasks: use `[[_~sample answer]]` with a natural sample.
