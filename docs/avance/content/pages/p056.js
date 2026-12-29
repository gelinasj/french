BOOK.page({
  page: 56,
  chapter: 5,
  kind: 'lesson',
  id: 'p56',
  title: { fr: 'Formation et caractéristiques', en: 'Formation and characteristics' },
  blocks: [
    { t: 'box',
      fr: 'Je suis en retard, il faut absolument que j’y **aille**.\nIl est nécessaire que vous **preniez** des chèques de voyage.',
      en: 'I’m late, I absolutely must **go** there.\nIt is necessary that you **take** traveler’s checks.' },

    { t: 'p',
      fr: 'Le subjonctif est formé à partir de la 3<sup>e</sup> personne du pluriel du présent de l’indicatif suivi de : **e – es – e – ions – iez – ent** (*voir tableau de conjugaison à la fin du livre*).',
      en: 'The subjunctive is formed from the 3rd person plural of the present indicative followed by: **-e – -es – -e – -ions – -iez – -ent** (*see the conjugation tables at the end of the book*).' },

    { t: 'cols', sizes: 'auto 1fr', cols: [
      [
        { t: 'label', fr: 'Présent de l’indicatif', en: 'Present indicative' },
        { t: 'ex', indent: 0, fr: 'ils / elles partent', en: 'they leave' }
      ],
      [
        { t: 'label', fr: 'Subjonctif présent', en: 'Present subjunctive' },
        { t: 'brace', groups: [
          { lead: { fr: 'Il faut que', en: 'It is necessary' }, items: [
            { fr: 'que je parte', en: 'that I leave' },
            { fr: 'que tu partes', en: 'that you leave' },
            { fr: 'qu’il / qu’elle / qu’on parte', en: 'that he / she / one leaves' },
            { fr: 'que nous partions', en: 'that we leave' },
            { fr: 'que vous partiez', en: 'that you leave' },
            { fr: 'qu’ils / qu’elles partent', en: 'that they leave' }
          ] }
        ] }
      ]
    ] },

    { t: 'h',
      fr: 'Contraintes d’utilisation : les deux sujets doivent être différents.',
      en: 'Usage constraints: the two subjects must be different.' },
    { t: 'cols', cols: [
      [
        { t: 'ex', fr: '*J’aimerais qu’il vienne*\n[sujets différents]',
          en: '*I would like him to come*\n[different subjects]' }
      ],
      [
        { t: 'ex', fr: '*J’aimerais <s>que je</s> vienne* → *J’aimerais venir*\n[mêmes sujets]',
          en: '*I would like <s>that I</s> come* → *I would like to come*\n[same subjects]' }
      ]
    ] },

    { t: 'break' },
    { t: 'h',
      fr: 'Le subjonctif par rapport à l’indicatif :',
      en: 'The subjunctive compared to the indicative:' },
    { t: 'cols', cols: [
      [
        { t: 'ex', fr: '*Je voudrais qu’il vienne.*', en: '*I would like him to come.*' },
        { t: 'ex', fr: '*Je ne crois pas qu’il le sache.*', en: '*I don’t think he knows it.*' },
        { t: 'ex', fr: '*Croyez-vous qu’il soit prêt ?*', en: '*Do you think he is ready?*' }
      ],
      [
        { t: 'ex', fr: '*Je pense qu’il viendra.*', en: '*I think he will come.*' },
        { t: 'ex', fr: '*Je crois qu’il le sait.*', en: '*I think he knows it.*' },
        { t: 'ex', fr: '*Je crois qu’il est prêt.*', en: '*I think he is ready.*' }
      ]
    ] },

    { t: 'li',
      fr: 'Le subjonctif exprime une action dont la réalisation n’est pas sûre ; elle est **possible** : « j’aimerais » exprime un souhait et le subjonctif « vienne » exprime que l’action est possible.',
      en: 'The subjunctive expresses an action whose realization is not certain; it is **possible**: “j’aimerais” expresses a wish and the subjunctive “vienne” expresses that the action is possible.' },
    { t: 'li',
      fr: 'La négation du verbe « croire » transforme la certitude exprimée par l’indicatif en **possibilité** exprimée par le subjonctif.',
      en: 'Negating the verb “croire” transforms the certainty expressed by the indicative into a **possibility** expressed by the subjunctive.' },
    { t: 'li',
      fr: 'L’interrogation du verbe « croire » transforme la certitude exprimée par l’indicatif en **possibilité** exprimée par le subjonctif.',
      en: 'Using the verb “croire” in a question transforms the certainty expressed by the indicative into a **possibility** expressed by the subjunctive.' },

    { t: 'p',
      fr: 'L’indicatif exprime que l’action est **probable** ou **sûre** :',
      en: 'The indicative expresses that the action is **probable** or **certain**:' },
    { t: 'ex',
      fr: '*Je pense qu’il viendra. Il est probable qu’il le sait.*',
      en: '*I think he will come. It is probable that he knows it.*' },

    { t: 'table',
      head: [
        { fr: 'Possibilité', en: 'Possibility' },
        { fr: 'Probabilité', en: 'Probability' },
        { fr: 'Certitude', en: 'Certainty' }
      ],
      rows: [
        [
          { fr: 'Il est possible\nqu’il vienne.', en: 'It is possible\nthat he will come.' },
          { fr: 'Il est probable\nqu’il viendra.', en: 'It is probable\nthat he will come.' },
          { fr: 'Il est certain\nqu’il viendra.', en: 'It is certain\nthat he will come.' }
        ]
      ] },

    { t: 'refs', items: [
      { fr: 'Tableaux des conjugaisons, p. 186', en: 'Verb conjugation tables, p. 186', to: 'p186' }
    ] }
  ]
});
