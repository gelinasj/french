BOOK.page({
  page: 200,
  chapter: 41,
  kind: 'lesson',
  id: 'p200',
  title: { fr: 'La chronologie', en: 'Chronology' },
  blocks: [
    { t: 'h', fr: 'Par rapport au présent', en: 'In relation to the present' },
    { t: 'table',
      head: [
        { fr: 'Avant-hier', en: 'The day before yesterday' },
        { fr: 'Hier', en: 'Yesterday' },
        { fr: 'Aujourd’hui', en: 'Today' },
        { fr: 'Demain', en: 'Tomorrow' },
        { fr: 'Après-demain', en: 'The day after tomorrow' }
      ],
      rows: [
        [
          { fr: 'matin\naprès-midi\nsoir', en: 'morning\nafternoon\nevening' },
          { fr: 'matin\naprès-midi\nsoir', en: 'morning\nafternoon\nevening' },
          { fr: '**Ce** matin\n**Cet** après-midi\n**Ce** soir', en: '**This** morning\n**This** afternoon\n**This** evening' },
          { fr: 'matin\naprès-midi\nsoir', en: 'morning\nafternoon\nevening' },
          { fr: 'matin\naprès-midi\nsoir', en: 'morning\nafternoon\nevening' }
        ],
        [
          { fr: 'La semaine\nd’avant', en: 'The week\nbefore' },
          { fr: 'La semaine\n**dernière**', en: '**Last**\nweek' },
          { fr: '**Cette** semaine', en: '**This** week' },
          { fr: 'La semaine\n**prochaine**', en: '**Next**\nweek' },
          { fr: 'La semaine\nd’après', en: 'The week\nafter' }
        ],
        [
          { fr: 'Le mois\nd’avant', en: 'The month\nbefore' },
          { fr: 'Le mois\n**dernier**', en: '**Last**\nmonth' },
          { fr: '**Ce** mois-ci', en: '**This** month' },
          { fr: 'Le mois\n**prochain**', en: '**Next**\nmonth' },
          { fr: 'Le mois\nd’après', en: 'The month\nafter' }
        ],
        [
          { fr: 'L’année\nd’avant', en: 'The year\nbefore' },
          { fr: 'L’année\n**dernière**', en: '**Last**\nyear' },
          { fr: '**Cette** année', en: '**This** year' },
          { fr: 'L’année\n**prochaine**', en: '**Next**\nyear' },
          { fr: 'L’année\nd’après', en: 'The year\nafter' }
        ]
      ] },

    { t: 'break' },
    { t: 'h', fr: 'Par rapport au passé ou au futur', en: 'In relation to the past or future' },
    { t: 'table',
      head: [
        { fr: 'Deux jours avant', en: 'Two days before' },
        { fr: 'La veille', en: 'The day before' },
        { fr: 'Ce jour-là', en: 'That day' },
        { fr: 'Le lendemain', en: 'The next day' },
        { fr: 'Deux jours après', en: 'Two days after' }
      ],
      rows: [
        [
          '',
          '',
          { fr: '**Ce** matin-là\n**Cet** après-midi-là\n**Ce** soir-là', en: '**That** morning\n**That** afternoon\n**That** evening' },
          '',
          ''
        ],
        [
          { fr: 'Deux semaines\navant', en: 'Two weeks\nbefore' },
          { fr: 'La semaine\n**d’avant**', en: 'The week\n**before**' },
          { fr: '**Cette** semaine-là', en: '**That** week' },
          { fr: 'La semaine\n**d’après**', en: 'The week\n**after**' },
          { fr: 'Deux semaines\naprès', en: 'Two weeks\nafter' }
        ],
        [
          { fr: 'Deux mois\navant', en: 'Two months\nbefore' },
          { fr: 'Le mois\n**d’avant**', en: 'The month\n**before**' },
          { fr: '**Ce** mois-là', en: '**That** month' },
          { fr: 'Le mois\n**d’après**', en: 'The month\n**after**' },
          { fr: 'Deux mois\naprès', en: 'Two months\nafter' }
        ],
        [
          { fr: 'Deux ans\navant', en: 'Two years\nbefore' },
          { fr: 'L’année\n**d’avant**', en: 'The year\n**before**' },
          { fr: '**Cette** année-là', en: '**That** year' },
          { fr: 'L’année\n**d’après**', en: 'The year\n**after**' },
          { fr: 'Deux ans\naprès', en: 'Two years\nafter' }
        ]
      ] },

    { t: 'li',
      fr: 'En langage formel et à l’écrit, on utilise :',
      en: 'In formal language and in writing, we use:' },
    { t: 'cols', cols: [
      [
        { t: 'ex',
          fr: '« *précédent(e)* »\n« *suivant(e)* »\n« *plus tôt* »\n« *plus tard* »',
          en: '“*précédent(e)*” (previous)\n“*suivant(e)*” (following)\n“*plus tôt*” (earlier)\n“*plus tard*” (later)' }
      ],
      [
        { t: 'ex', indent: 0,
          fr: 'de préférence à',
          en: 'in preference to' }
      ],
      [
        { t: 'ex', indent: 0,
          fr: '« *d’avant* »\n« *d’après* »\n« *avant* »\n« *après* »',
          en: '“*d’avant*” (before)\n“*d’après*” (after)\n“*avant*” (before)\n“*après*” (after)' }
      ]
    ] },

    { t: 'refs', items: [
      { fr: '« -ci » et « -là », p. 40', en: '“-ci” and “-là”, p. 40', to: 'p40' }
    ] }
  ]
});
