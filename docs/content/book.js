/* Book registry. Page files call BOOK.page({...}); chapters list the printed pages in order. */
window.BOOK = {
  title: { fr: 'Grammaire progressive du français', en: 'Progressive French Grammar' },
  level: { fr: 'Niveau intermédiaire', en: 'Intermediate level' },
  chapters: [
    { n: 1, title: { fr: 'Le verbe « être »', en: 'The verb “être” (to be)' }, pages: [8, 9, 10, 11] },
    { n: 2, title: { fr: 'L’adjectif (1)', en: 'Adjectives (1)' }, pages: [12, 13, 14, 15, 16, 17] }
  ],
  pages: {},
  page(p) { this.pages[p.page] = p; }
};
