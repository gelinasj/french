BOOK.page({
  page: 216,
  chapter: 45,
  kind: 'lesson',
  id: 'p216',
  title: { fr: 'Le discours indirect au passé', en: 'Indirect speech in the past' },
  blocks: [
    { t: 'box',
      fr: 'Il m’a dit qu’il **était** écrivain et qu’il **avait écrit** plusieurs romans.\nIl m’a dit qu’il me **donnerait** ses livres.',
      en: 'He told me that he **was** a writer and that he **had written** several novels.\nHe told me that he **would give** me his books.' },

    { t: 'section', fr: 'Utilisation et formation', en: 'Use and formation' },
    { t: 'h',
      fr: 'On utilise principalement le discours indirect pour rapporter un dialogue (ou des pensées) **au passé** :',
      en: 'Indirect speech is mainly used to report a dialogue (or thoughts) **in the past**:' },
    { t: 'ex',
      fr: '*Il m’**a dit** qu’il **était** allemand.*\n*Je **croyais** qu’il **était** anglais.*',
      en: '*He **told** me that he **was** German.*\n*I **thought** he **was** English.*' },

    { t: 'h',
      fr: 'Après un verbe introducteur au passé, le reste de la phrase se met au passé. C’est un phénomène de **concordance** :',
      en: 'After an introductory verb in the past, the rest of the sentence shifts to the past. This is a phenomenon of **sequence of tenses** (**concordance**):' },
    { t: 'cols', sizes: 'minmax(0,1fr) auto', cols: [
      [
        { t: 'brace', groups: [
          { lead: { fr: '*Il dit qu’*', en: '*He says that*' }, items: [
            { fr: '*il pleut.*', en: '*it is raining.*' },
            { fr: '*il a plu.*', en: '*it rained.*' },
            { fr: '*il va pleuvoir.*', en: '*it is going to rain.*' },
            { fr: '*il pleuvra.*', en: '*it will rain.*' }
          ] },
          { lead: { fr: '*Il **a dit** qu’*', en: '*He **said** that*' }, items: [
            { fr: '*il pleuv**ait**.*', en: '*it **was raining**.*' },
            { fr: '*il **avait** plu.*', en: '*it **had** rained.*' },
            { fr: '*il **allait** pleuvoir.*', en: '*it **was going** to rain.*' },
            { fr: '*il pleuvr**ait**.*', en: '*it **would** rain.*' }
          ] }
        ] }
      ],
      [
        { t: 'li', icon: 'note',
          fr: 'Le passé « s’entend » dans les finales à l’imparfait.',
          en: 'The past “is heard” in the imperfect endings.' }
      ]
    ] },

    { t: 'table', rows: [
      [ { fr: 'présent', en: 'present' }, '→', { fr: 'imparfait', en: 'imperfect' } ],
      [ { fr: 'passé composé', en: 'passé composé' }, '→', { fr: 'plus-que-parfait', en: 'pluperfect' } ],
      [ { fr: 'futur proche', en: 'near future' }, '→', { fr: '« aller » à l’imparfait + inf.', en: '“aller” in the imperfect + inf.' } ],
      [ { fr: 'futur simple', en: 'simple future' }, '→', { fr: 'conditionnel', en: 'conditional' } ]
    ] },

    { t: 'break' },
    { t: 'h',
      fr: 'L’imparfait de concordance a une valeur phonétique, ce n’est pas un vrai passé :',
      en: 'The sequence-of-tenses imperfect has a phonetic value; it is not a true past:' },
    { t: 'cols', order: 'rows', cols: [
      [
        { t: 'ex', fr: '*Il m’a dit qu’il **était** allemand.*', en: '*He told me that he **was** German.*' },
        { t: 'ex', fr: '*Il m’a dit qu’il **viendrait** en mars.*', en: '*He told me that he **would come** in March.*' }
      ],
      [
        { t: 'p', fr: '= Il est allemand.', en: '= He is German.' },
        { t: 'p', fr: '= Il viendra en mars.', en: '= He will come in March.' }
      ]
    ] },

    { t: 'li',
      fr: 'Dans la principale, « dire » est souvent au passé composé, « croire » et « penser » à l’imparfait :',
      en: 'In the main clause, “dire” is often in the passé composé, while “croire” and “penser” are in the imperfect:' },
    { t: 'cols', order: 'rows', cols: [
      [
        { t: 'ex', fr: '*On m’**a dit** que...*', en: '*I **was told** that...*' },
        { t: 'ex', fr: '*Je **croyais**/Je **pensais** que*', en: '*I **believed**/I **thought** that*' }
      ],
      [
        { t: 'p', fr: '(un jour)', en: '(one day)' },
        { t: 'p', fr: '(situation mentale)', en: '(mental state)' }
      ]
    ] },

    { t: 'li',
      fr: 'Parfois, la concordance n’est pas appliquée quand on annonce un résultat ou quand on constate un fait nouveau :',
      en: 'Sometimes sequence of tenses is not applied when announcing a result or stating a newly established fact:' },
    { t: 'ex',
      fr: '*On a constaté que le mont Blanc fait 4 810 m (et pas 4 807 m).*',
      en: '*It has been found that Mont Blanc is 4,810 m high (and not 4,807 m).*' },

    { t: 'refs', items: [
      { fr: 'Discours indirect au présent, p. 156', en: 'Indirect speech in the present, p. 156', to: 'p156' }
    ] }
  ]
});
