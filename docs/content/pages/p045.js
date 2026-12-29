BOOK.page({
  page: 45,
  chapter: 10,
  kind: 'exercises',
  id: 'p45',
  title: { fr: 'Exercices', en: 'Exercises' },
  blocks: [
    { t: 'exercise', n: 1, id: 'p45e1',
      instr: { fr: 'Complétez, si c’est nécessaire. Citez des pays que vous connaissez et où vous êtes allé(e).',
               en: 'Complete, if necessary. Name countries you know and have been to.' },
      body: [
        { t: 'frame', title: { fr: 'Un grand voyageur', en: 'A great traveler' }, body: [
          { t: 'cols', order: 'cols', cols: [
            [
              { t: 'line', fr: '– Quels pays connaissez-vous ?', en: '– Which countries do you know?' },
              { t: 'line',
                fr: '– Je connais [[le]] Japon, [[la]] Chine, [[la]] Russie, [[la]] Finlande, [[le]] Chili, [[les]] États-Unis, [[le]] Canada, [[le]] Mexique et [[~—]] Cuba.',
                en: '– I know [[Japan]], [[China]], [[Russia]], [[Finland]], [[Chile]], [[the]] United States, [[Canada]], [[Mexico]] and [[Cuba]].' }
            ],
            [
              { t: 'line',
                fr: '– C’est vrai ? Vous êtes allé [[au]] Japon, [[en]] Chine, [[en]] Russie, [[en]] Finlande, [[au]] Chili, [[aux]] États-Unis, [[au]] Canada, [[au]] Mexique et [[à]] Cuba !',
                en: '– Really? You’ve been [[to]] Japan, [[to]] China, [[to]] Russia, [[to]] Finland, [[to]] Chile, [[to]] the United States, [[to]] Canada, [[to]] Mexico and [[to]] Cuba!' },
              { t: 'line', fr: '– Oui, et je repars demain.', en: '– Yes, and I’m leaving again tomorrow.' }
            ]
          ] }
        ] },
        { t: 'notes', id: 'p45e1-notes', rows: 3,
          placeholder: { fr: 'Citez des pays que vous connaissez et où vous êtes allé(e)…',
                         en: 'Name countries you know and have been to…' } }
      ] },

    { t: 'exercise', n: 2, id: 'p45e2',
      instr: { fr: 'Situez les lieux avec « à », « en » ou « au(x) », selon le modèle.',
               en: 'Locate the places with “à”, “en” or “au(x)”, following the model.' },
      body: [
        { t: 'line', fr: 'Où se trouvent :', en: 'Where are the following located:' },
        { t: 'cols', order: 'rows', cols: [
          [
            { t: 'item', n: 1, fr: 'La tour Eiffel ?', en: 'The Eiffel Tower?' },
            { t: 'item', n: 2, fr: 'Les chutes du Niagara ?', en: 'Niagara Falls?' },
            { t: 'item', n: 3, fr: 'Le Kilimandjaro ?', en: 'Mount Kilimanjaro?' },
            { t: 'item', n: 4, fr: 'Le canal de Suez ?', en: 'The Suez Canal?' },
            { t: 'item', n: 5, fr: 'Le « Pain de sucre » ?', en: 'Sugarloaf Mountain?' },
            { t: 'item', n: 6, fr: 'Le Colisée ?', en: 'The Colosseum?' }
          ],
          [
            { t: 'line', fr: '– [[À]] Paris, [[en]] France, [[en]] Europe.', en: '– [[In]] Paris, [[in]] France, [[in]] Europe.' },
            { t: 'line', fr: '– [[En]] Amérique du Nord, [[aux]] États-Unis et [[au]] Canada.', en: '– [[In]] North America, [[in]] the United States and [[in]] Canada.' },
            { t: 'line', fr: '– [[En]] Afrique, [[au]] Kenya et [[en]] Tanzanie.', en: '– [[In]] Africa, [[in]] Kenya and [[in]] Tanzania.' },
            { t: 'line', fr: '– [[En]] Égypte, [[en]] Afrique du Nord.', en: '– [[In]] Egypt, [[in]] North Africa.' },
            { t: 'line', fr: '– [[À]] Rio, [[au]] Brésil, [[en]] Amérique du Sud.', en: '– [[In]] Rio, [[in]] Brazil, [[in]] South America.' },
            { t: 'line', fr: '– [[À]] Rome, [[en]] Italie, [[en]] Europe.', en: '– [[In]] Rome, [[in]] Italy, [[in]] Europe.' }
          ]
        ] }
      ] },

    { t: 'break' },
    { t: 'exercise', n: 3, id: 'p45e3', recap: true,
      instr: { fr: 'Complétez avec « être », les possessifs, et « à », « en », « au(x) ».',
               en: 'Complete with “être”, possessives, and “à”, “en”, “au(x)”.' },
      body: [
        { t: 'frame', title: { fr: 'Une famille cosmopolite', en: 'A cosmopolitan family' }, body: [
          { t: 'p',
            fr: '{{Mon}} grand-père {{est à}} Berlin, {{en}} Allemagne. [[Mon]] frère [[est au]] Caire, [[en]] Égypte. [[Ma]] sœur et moi, nous [[sommes]] [[à]] Rotterdam, [[aux]] Pays-Bas. [[Mon]] oncle [[est à]] La Havane, [[à]] Cuba. [[Ma]] cousine Beth [[est]] [[à]] Nicosie, [[à]] Chypre, [[mes]] cousins [[sont]] [[à]] Téhéran [[en]] Iran et mes parents [[sont à]] Madrid [[en]] Espagne.',
            en: '{{My}} grandfather {{is in}} Berlin, {{in}} Germany. [[My]] brother [[is in]] Cairo, [[in]] Egypt. [[My]] sister and I, we [[are]] [[in]] Rotterdam, [[in]] the Netherlands. [[My]] uncle [[is in]] Havana, [[in]] Cuba. [[My]] cousin Beth [[is]] [[in]] Nicosia, [[in]] Cyprus, [[my]] cousins [[are]] [[in]] Tehran [[in]] Iran and my parents [[are in]] Madrid [[in]] Spain.' }
        ] }
      ] },

    { t: 'exercise', n: 4, id: 'p45e4', recap: true, free: true,
      instr: { fr: 'Faites des phrases selon le modèle. Situez l’Himalaya, Topkapi, l’Etna, etc.',
               en: 'Make sentences following the model. Locate the Himalayas, Topkapi, Mount Etna, etc.' },
      body: [
        { t: 'cols', cols: [
          [
            { t: 'line', fr: 'Inde : Le Taj Mahal (tombeau célèbre)', en: 'India: The Taj Mahal (famous tomb)' },
            { t: 'line', fr: 'Japon : Fuji Yama (grand volcan sacré)', en: 'Japan: Mount Fuji (great sacred volcano)' }
          ],
          [
            { t: 'line', fr: 'Pérou : Machu Picchu (site archéologique inca)', en: 'Peru: Machu Picchu (Inca archaeological site)' },
            { t: 'line', fr: 'Écosse : Loch Ness (lac mystérieux)', en: 'Scotland: Loch Ness (mysterious lake)' }
          ]
        ] },
        { t: 'line',
          fr: '{{En Inde, il y a un tombeau célèbre : c’est le Taj Mahal.}}',
          en: '{{In India, there is a famous tomb: it’s the Taj Mahal.}}' },
        { t: 'line',
          fr: '[[_Au Pérou, il y a un site archéologique inca : c’est le Machu Picchu.|Au Pérou, il y a un site archéologique inca : c’est Machu Picchu.]]',
          en: '[[In Peru, there is an Inca archaeological site: it’s Machu Picchu.]]' },
        { t: 'line',
          fr: '[[_Au Japon, il y a un grand volcan sacré : c’est le Fuji Yama.|Au Japon, il y a un grand volcan sacré : c’est Fuji Yama.]]',
          en: '[[In Japan, there is a great sacred volcano: it’s Mount Fuji.]]' },
        { t: 'line',
          fr: '[[_En Écosse, il y a un lac mystérieux : c’est le Loch Ness.|En Écosse, il y a un lac mystérieux : c’est Loch Ness.]]',
          en: '[[In Scotland, there is a mysterious lake: it’s Loch Ness.]]' },
        { t: 'line',
          fr: '{{Dans mon pays}} [[_~il y a une tour célèbre : c’est la tour Eiffel.]]',
          en: '{{In my country}} [[there is a famous tower: it’s the Eiffel Tower.]]' },
        { t: 'notes', id: 'p45e4-notes', rows: 3,
          placeholder: { fr: 'Situez l’Himalaya, Topkapi, l’Etna, etc.', en: 'Locate the Himalayas, Topkapi, Mount Etna, etc.' } }
      ] }
  ]
});
