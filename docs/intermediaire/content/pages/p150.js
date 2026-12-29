BOOK.page({
  page: 150,
  chapter: 33,
  kind: 'lesson',
  id: 'p150',
  title: { fr: '« Quel », « quelle », « quels », « quelles »', en: '“Quel”, “quelle”, “quels”, “quelles”' },
  blocks: [
    { t: 'box',
      fr: '– **Quelle** heure est-il ? – **Quel** jour sommes-nous ?\n– **Quel** beau temps ! – **Qu’est-ce qu’**il fait beau !',
      en: '– **What** time is it? – **What** day is it?\n– **What** nice weather! – **How** nice the weather is!' },

    { t: 'h',
      fr: '« Quel(s) », « quelle(s) » interrogatifs portent sur un **nom** :',
      en: 'Interrogative “quel(s)”, “quelle(s)” refer to a **noun**:' },
    { t: 'ex',
      fr: '***Quel** âge avez-vous ?*\n***Quelle** est votre nationalité ?*\n***Quels** pays connaissez-vous ?*\n***Quelles** langues parlez-vous ?*',
      en: '***How** old are you? (lit. What age do you have?)*\n***What** is your nationality?*\n***Which** countries do you know?*\n***What** languages do you speak?*' },
    { t: 'table',
      head: ['', { fr: 'Masculin', en: 'Masculine' }, { fr: 'Féminin', en: 'Feminine' }],
      rows: [
        [{ fr: 'Singulier', en: 'Singular' }, '***quel***', '***quelle***'],
        [{ fr: 'Pluriel', en: 'Plural' }, '***quels***', '***quelles***']
      ] },
    { t: 'cols', cols: [
      [
        { t: 'li', icon: 'warn', fr: 'Dites :', en: 'Say:' },
        { t: 'ex', fr: '*– Quelle est votre profession ?*', en: '*– What is your profession?*' }
      ],
      [
        { t: 'p', fr: 'Ne dites pas :', en: 'Do not say:' },
        { t: 'ex', fr: '*– <s>Qu’est-ce</s> que votre profession ?*', en: '*– <s>Qu’est-ce</s> que votre profession ?*' }
      ]
    ] },

    { t: 'h',
      fr: 'Pour choisir entre plusieurs possibilités, on utilise « lequel » :',
      en: 'To choose between several possibilities, we use “lequel”:' },
    { t: 'brace', groups: [
      { lead: { fr: '*– Passe-moi le stylo.*', en: '*– Pass me the pen.*' },
        items: [
          { fr: '*– **Quel** stylo ? (je ne vois pas de stylo…)*', en: '*– **What** pen? (I don’t see a pen…)*' },
          { fr: '*– **Lequel** ? (le bleu ou le rouge ?)*', en: '*– **Which one**? (the blue one or the red one?)*' }
        ] }
    ] },
    { t: 'table',
      head: ['', { fr: 'Masculin', en: 'Masculine' }, { fr: 'Féminin', en: 'Feminine' }],
      rows: [
        [{ fr: 'Singulier', en: 'Singular' }, '***lequel***', '***laquelle***'],
        [{ fr: 'Pluriel', en: 'Plural' }, '***lesquels***', '***lesquelles***']
      ] },

    { t: 'break' },
    { t: 'section', fr: 'L’exclamation', en: 'Exclamations' },
    { t: 'p',
      fr: 'L’exclamation exprime un sentiment intense (joie, étonnement, etc.) :',
      en: 'An exclamation expresses a strong feeling (joy, surprise, etc.):' },
    { t: 'cols', cols: [
      [
        { t: 'ex', fr: '*Le temps est splendide !*\n*L’eau est glacée !*', en: '*The weather is splendid!*\n*The water is freezing!*' }
      ],
      [
        { t: 'ex', fr: '*Il fait chaud !*\n*Cette fille est superbe !*', en: '*It’s hot!*\n*This girl is gorgeous!*' }
      ]
    ] },

    { t: 'h',
      fr: 'Pour renforcer l’exclamation, on peut utiliser :',
      en: 'To strengthen an exclamation, you can use:' },
    { t: 'cols', cols: [
      [
        { t: 'li', fr: '« **Quel(s)** », « **quelle(s)** »', en: '“**Quel(s)**”, “**quelle(s)**”' },
        { t: 'ex',
          fr: '*– **Quel** temps splendide !*\n*– **Quelle** jolie fille !*\n*– **Quel** idiot !*',
          en: '*– **What** splendid weather!*\n*– **What a** pretty girl!*\n*– **What an** idiot!*' }
      ],
      [
        { t: 'li', fr: '« **Qu’est-ce que** » / « **que** » / « **comme** »', en: '“**Qu’est-ce que**” / “**que**” / “**comme**”' },
        { t: 'ex',
          fr: '*– **Qu’est-ce qu’**il fait chaud !* (fam.)\n*– **Qu’**elle est jolie !*\n*– **Comme** je suis bête !*',
          en: '*– **How** hot it is!* (informal)\n*– **How** pretty she is!*\n*– **How** silly I am!*' }
      ]
    ] }
  ]
});
