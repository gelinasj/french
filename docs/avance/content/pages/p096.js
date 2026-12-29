BOOK.page({
  page: 96,
  chapter: 14,
  kind: 'lesson',
  id: 'p96',
  title: { fr: 'La concordance des temps dans le discours indirect', en: 'Sequence of tenses in indirect speech' },
  blocks: [
    { t: 'h',
      fr: 'Quand le verbe qui introduit le discours indirect est au **présent** ou au **futur**, il n’y a pas changement de temps dans le passage du discours direct au discours indirect :',
      en: 'When the verb introducing indirect speech is in the **present** or **future**, there is no tense change when moving from direct speech to indirect speech:' },
    { t: 'ex',
      fr: '*– Je **n’ai** pas **pris** le journal qui était sur la table.*\n*– Il **affirme** qu’il **n’a** pas **pris** le journal qui était sur la table.*\n*– Si tu lui demandes, il te **dira** qu’il **n’a** pas **pris** le journal qui était sur la table.*',
      en: '*– I **did** not **take** the newspaper that was on the table.*\n*– He **states** that he **did** not **take** the newspaper that was on the table.*\n*– If you ask him, he **will tell** you that he **did** not **take** the newspaper that was on the table.*' },

    { t: 'h',
      fr: 'Quand le verbe qui introduit le discours indirect est à un **temps du passé**, le changement de temps dans le passage du discours direct au discours indirect se fait selon les règles de la concordance des temps :',
      en: 'When the verb introducing indirect speech is in a **past tense**, the tense change from direct speech to indirect speech follows the rules of the sequence of tenses:' },
    { t: 'table',
      head: [
        { fr: 'Discours direct', en: 'Direct speech' },
        '',
        { fr: 'Discours indirect', en: 'Indirect speech' }
      ],
      rows: [
        [ { fr: 'Présent', en: 'Present' }, '→', { fr: 'Imparfait (simultanéité)', en: 'Imperfect (simultaneity)' } ],
        [ { fr: 'Passé composé', en: 'Passé composé' }, '→', { fr: 'Plus-que-parfait (antériorité)', en: 'Pluperfect (anteriority)' } ],
        [ { fr: 'Futur proche', en: 'Near future' }, '→', { fr: 'Aller à l’imparfait + infinitif (postériorité)', en: 'Aller in the imperfect + infinitive (posteriority)' } ],
        [ { fr: 'Passé récent', en: 'Recent past' }, '→', { fr: 'Venir à l’imparfait + infinitif (antériorité)', en: 'Venir in the imperfect + infinitive (anteriority)' } ],
        [ { fr: 'Futur', en: 'Future' }, '→', { fr: 'Conditionnel (postériorité)', en: 'Conditional (posteriority)' } ],
        [ { fr: 'Imparfait', en: 'Imperfect' }, '→', { fr: 'Imparfait (simultanéité)', en: 'Imperfect (simultaneity)' } ],
        [ { fr: 'Plus-que-parfait', en: 'Pluperfect' }, '→', { fr: 'Plus-que-parfait (simultanéité)', en: 'Pluperfect (simultaneity)' } ],
        [ { fr: 'Conditionnel', en: 'Conditional' }, '→', { fr: 'Conditionnel (simultanéité)', en: 'Conditional (simultaneity)' } ]
      ] },

    { t: 'break' },
    { t: 'aside',
      fr: 'Verbes introducteurs au passé : *Il a dit / Il disait / Il dit / Il avait dit…*',
      en: 'Past introductory verbs: *He said / He was saying / He said (past simple) / He had said…*' },
    { t: 'cols', order: 'rows', cols: [
      [
        { t: 'ex', fr: '*– Je **reçois** beaucoup de visites. →*', en: '*– I **receive** many visitors. →*' },
        { t: 'ex', fr: '*– **J’ai reçu** beaucoup de visites.*', en: '*– **I received** many visitors.*' },
        { t: 'ex', fr: '*– Je **vais recevoir** beaucoup de visites.*', en: '*– I **am going to receive** many visitors.*' },
        { t: 'ex', fr: '*– Je **viens de recevoir** beaucoup de visites.*', en: '*– I **have just received** many visitors.*' },
        { t: 'ex', fr: '*– Je **recevrai** beaucoup de visites.*', en: '*– I **will receive** many visitors.*' },
        { t: 'ex', fr: '*– Je **recevais** beaucoup de visites.*', en: '*– I **used to receive** many visitors.*' },
        { t: 'ex', fr: '*– Je **n’avais pas reçu** beaucoup de visites.*', en: '*– I **had not received** many visitors.*' },
        { t: 'ex', fr: '*– **J’aimerais recevoir** beaucoup de visites.*', en: '*– **I would like to receive** many visitors.*' }
      ],
      [
        { t: 'ex', fr: '*qu’il **recevait** beaucoup de visites.*', en: '*that he **received** many visitors.*' },
        { t: 'ex', fr: '*qu’il **avait reçu** beaucoup de visites.*', en: '*that he **had received** many visitors.*' },
        { t: 'ex', fr: '*qu’il **allait recevoir** beaucoup de visites.*', en: '*that he **was going to receive** many visitors.*' },
        { t: 'ex', fr: '*qu’il **venait de recevoir** beaucoup de visites.*', en: '*that he **had just received** many visitors.*' },
        { t: 'ex', fr: '*qu’il **recevrait** beaucoup de visites.*', en: '*that he **would receive** many visitors.*' },
        { t: 'ex', fr: '*qu’il **recevait** beaucoup de visites.*', en: '*that he **used to receive** many visitors.*' },
        { t: 'ex', fr: '*qu’il **n’avait pas reçu** beaucoup de visites.*', en: '*that he **had not received** many visitors.*' },
        { t: 'ex', fr: '*qu’il **aimerait recevoir** beaucoup de visites.*', en: '*that he **would like to receive** many visitors.*' }
      ]
    ] }
  ]
});
