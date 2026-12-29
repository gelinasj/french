BOOK.page({
  page: 34,
  chapter: 5,
  kind: 'lesson',
  id: 'p34',
  title: { fr: 'La profession', en: 'Professions' },
  blocks: [
    { t: 'box',
      fr: 'Paul est médecin. **Il est** pédiatre.\n**C’est un** pédiatre renommé.',
      en: 'Paul is a doctor. **He is** a pediatrician.\n**He is a** renowned pediatrician.' },

    { t: 'h',
      fr: 'Dans certains cas, on ne met **pas d’article** devant les noms de profession :',
      en: 'In certain cases, **no article** is used before names of professions:' },
    { t: 'ex',
      fr: '*Je suis **secrétaire**. Tu es **ingénieur**. Vous êtes **professeur**.*',
      en: '*I am a **secretary**. You are an **engineer**. You are a **teacher**.*' },
    { t: 'li',
      fr: 'L’absence d’article concerne la nationalité, la religion, la profession, etc., qui sont traitées comme des adjectifs :',
      en: 'The absence of an article applies to nationality, religion, profession, etc., which are treated like adjectives:' },
    { t: 'ex', indent: true,
      fr: '*Paul est **professeur**.*\n*Il est **anglais**. Il est **protestant**. Il est **marié**.*',
      en: '*Paul is a **teacher**.*\n*He is **English**. He is **Protestant**. He is **married**.*' },

    { t: 'h',
      fr: 'On met un article pour apporter une **précision** :',
      en: 'An article is used to add a **detail** (qualifier):' },
    { t: 'ex',
      fr: '*Paul est **un** professeur <u>exceptionnel</u>.*\n*Paul est **un** <u>bon</u> professeur.*',
      en: '*Paul is **an** <u>exceptional</u> teacher.*\n*Paul is **a** <u>good</u> teacher.*' },
    { t: 'li',
      fr: 'On ne met pas d’article quand la précision indique une **catégorie professionnelle** :',
      en: 'No article is used when the detail indicates a **professional category**:' },
    { t: 'cols', cols: [
      [
        { t: 'ex', indent: true,
          fr: '*Paul est **médecin généraliste**.*',
          en: '*Paul is a **general practitioner**.*' }
      ],
      [
        { t: 'ex',
          fr: '*Paul est **un** bon médecin.*',
          en: '*Paul is **a** good doctor.*' }
      ]
    ] },
    { t: 'ex', indent: true,
      fr: '(« Médecin généraliste » est une catégorie professionnelle, mais pas « bon médecin ».)',
      en: '(“General practitioner” is a professional category, whereas “good doctor” is not.)' },

    { t: 'break' },
    { t: 'li',
      fr: 'On utilise « **c’est** » au lieu de « **il est** » devant un **nom déterminé** :',
      en: 'Use “**c’est**” instead of “**il est**” before a **noun with a determiner**:' },
    { t: 'cols', cols: [
      [
        { t: 'ex', indent: true,
          fr: '*– **C’est mon** voisin.*\n*– **C’est un** professeur.*\n*– **C’est un** jeune professeur d’anglais.*',
          en: '*– **He’s my** neighbor.*\n*– **He’s a** teacher.*\n*– **He’s a** young English teacher.*' },
        { t: 'ex', indent: true,
          fr: '« C’est » + **nom** déterminé',
          en: '“C’est” + **noun** with determiner' }
      ],
      [
        { t: 'ex',
          fr: '*– **Il est** sympathique ?*\n*– **Il est** professeur de quoi ?*\n*– Ah, **il est** prof d’anglais !*',
          en: '*– **Is he** nice?*\n*– What kind of teacher **is he**?*\n*– Oh, **he’s** an English teacher!*' },
        { t: 'ex',
          fr: '« Il est » + **adjectif** ou profession',
          en: '“Il est” + **adjective** or profession' }
      ]
    ] },
    { t: 'cols', cols: [
      [
        { t: 'li', icon: 'warn', fr: 'Dites :', en: 'Say:' },
        { t: 'ex', indent: true,
          fr: '***C’est un** bon professeur.*\n***C’est mon** voisin.*',
          en: '***He is a** good teacher.*\n***He is my** neighbor.*' }
      ],
      [
        { t: 'p', fr: 'Ne dites pas :', en: 'Do not say:' },
        { t: 'ex', indent: true,
          fr: '*Il est <s>un</s>…*\n*Il est <s>mon</s>…*',
          en: '*Il est <s>un</s>…*\n*Il est <s>mon</s>…*' }
      ]
    ] },

    { t: 'h',
      fr: 'Certains noms de profession qui n’avaient pas de féminin ont aujourd’hui deux formes.',
      en: 'Some profession nouns that used to have no feminine form now have two forms.' },
    { t: 'brace', groups: [
      { lead: { fr: '*Paul est*', en: '*Paul is a*' },
        items: [
          { fr: '*professeur.*', en: '*teacher.*' },
          { fr: '*écrivain.*', en: '*writer.*' },
          { fr: '*auteur.*', en: '*author.*' }
        ] },
      { lead: { fr: '*Marie est*', en: '*Marie is a*' },
        items: [
          { fr: '*professeur/professeure.*', en: '*teacher.*' },
          { fr: '*écrivain/écrivaine.*', en: '*writer.*' },
          { fr: '*auteur/auteure.*', en: '*author.*' }
        ] }
    ] },
    { t: 'cols', cols: [
      [
        { t: 'li', icon: 'warn', fr: 'À la question :', en: 'To the question:' },
        { t: 'ex', indent: true,
          fr: '*– Quelle est votre profession ?*\n*– Qu’est-ce que vous faites (comme travail/dans la vie) ?*',
          en: '*– What is your profession?*\n*– What do you do (for work/for a living)?*' }
      ],
      [
        { t: 'li', fr: 'Répondez :', en: 'Answer:' },
        { t: 'ex', indent: true,
          fr: '*– Je suis professeur/comptable…*\n*– Je travaille dans une école/banque…*\n<s>Ma profession est comptable.</s>',
          en: '*– I am a teacher/accountant…*\n*– I work in a school/bank…*\n<s>My profession is accountant.</s>' }
      ]
    ] }
  ]
});
