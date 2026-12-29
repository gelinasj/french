BOOK.page({
  page: 15,
  chapter: 2,
  kind: 'exercises',
  id: 'p15',
  title: { fr: 'Exercices', en: 'Exercises' },
  blocks: [
    { t: 'exercise', n: 1, id: 'p15e1',
      instr: { fr: 'Mettez au pluriel, selon le modèle.', en: 'Put into the plural, following the model.' },
      body: [
        { t: 'item', n: 1, fr: 'Pierre est sympathique. Pierre et Alain {{sont sympathiques}}.',
          en: 'Pierre is friendly. Pierre and Alain {{are friendly}}.' },
        { t: 'item', n: 2, fr: 'Stephan est réservé. Stephan et William [[_sont réservés.]]',
          en: 'Stephan is reserved. Stephan and William [[are reserved.]]' },
        { t: 'item', n: 3, fr: 'Arthur est petit et mince. Arthur et Bruno [[_sont petits et minces.]]',
          en: 'Arthur is short and slim. Arthur and Bruno [[are short and slim.]]' },
        { t: 'item', n: 4, fr: 'Le père de Jim est roux. Les parents de Jim [[_sont roux.]]',
          en: 'Jim’s father is red-haired. Jim’s parents [[are red-haired.]]' },
        { t: 'item', n: 5, fr: 'Marcello est jaloux. Marcello et Alberto [[_sont jaloux.]]',
          en: 'Marcello is jealous. Marcello and Alberto [[are jealous.]]' }
      ] },

    { t: 'exercise', n: 2, id: 'p15e2',
      instr: { fr: 'Complétez en mettant au pluriel les adjectifs soulignés.',
               en: 'Complete by putting the underlined adjectives into the plural.' },
      body: [
        { t: 'frame', title: { fr: 'C’est la mode !', en: 'It’s the fashion!' }, body: [
          { t: 'cols', cols: [
            [
              { t: 'line', fr: '– J’aime bien ce pull, il est très doux, mais il est trop <u>court</u> et il est trop <u>serré</u>.',
                en: '– I really like this sweater, it’s very soft, but it’s too <u>short</u> and it’s too <u>tight</u>.' },
              { t: 'line', fr: '– C’est la mode ! Cette année, les pulls sont [[courts]] et ils sont très [[serrés]] !',
                en: '– It’s the fashion! This year, sweaters are [[short]] and they are very [[tight]]!' }
            ],
            [
              { t: 'line', fr: '– Oui, mais moi, je suis <u>classique</u>, <u>ringarde</u> et <u>démodée</u>…',
                en: '– Yes, but me, I’m <u>classic</u>, <u>uncool</u> and <u>old-fashioned</u>…' },
              { t: 'line', fr: '– Alors, essayez ces pantalons, ils sont vraiment [[classiques]], [[ringards]] et [[démodés]] !',
                en: '– Then try these trousers, they are really [[classic]], [[uncool]] and [[old-fashioned]]!' }
            ]
          ] }
        ] }
      ] },

    { t: 'break' },
    { t: 'exercise', n: 3, id: 'p15e3',
      instr: { fr: 'Mettez au pluriel selon le modèle.', en: 'Put into the plural following the model.' },
      body: [
        { t: 'item', n: 1, fr: '– Michel est intelligent et sa femme aussi. – {{C’est vrai, ils sont intelligents, tous les deux.}}',
          en: '– Michel is intelligent and so is his wife. – {{That’s true, they are both intelligent.}}' },
        { t: 'item', n: 2, fr: '– Solal est beau et Ariane aussi. – [[_C’est vrai, ils sont beaux, tous les deux.|C’est vrai, ils sont beaux tous les deux.|Ils sont beaux, tous les deux.]]',
          en: '– Solal is good-looking and so is Ariane. – [[That’s true, they are both good-looking.]]' },
        { t: 'item', n: 3, fr: '– Paul est enrhumé et Julie aussi. – [[_C’est vrai, ils sont enrhumés, tous les deux.|C’est vrai, ils sont enrhumés tous les deux.|Ils sont enrhumés, tous les deux.]]',
          en: '– Paul has a cold and so does Julie. – [[That’s true, they both have a cold.]]' },
        { t: 'item', n: 4, fr: '– David est original et Luca aussi. – [[_C’est vrai, ils sont originaux, tous les deux.|C’est vrai, ils sont originaux tous les deux.|Ils sont originaux, tous les deux.]]',
          en: '– David is original and so is Luca. – [[That’s true, they are both original.]]' }
      ] },

    { t: 'exercise', n: 4, id: 'p15e4',
      instr: { fr: 'Commentez le menu, selon le modèle.', en: 'Comment on the menu, following the model.' },
      body: [
        { t: 'cols', sizes: 'minmax(0,1.4fr) minmax(0,1fr)', cols: [
          [
            { t: 'item', n: 1, fr: '– Le poisson est frais. Et les crevettes ? – {{Elles sont aussi très fraîches !}}',
              en: '– The fish is fresh. And the shrimp? – {{They are very fresh too!}}' },
            { t: 'item', n: 2, fr: '– Le riz est salé. Et les frites ? – [[_Elles sont aussi très salées !|Elles sont très salées aussi !|Elles aussi sont très salées !]]',
              en: '– The rice is salty. And the fries? – [[They are very salty too!]]' },
            { t: 'item', n: 3, fr: '– Le dessert est original. Et les entrées ? – [[_Elles sont aussi très originales !|Elles sont très originales aussi !|Elles aussi sont très originales !]]',
              en: '– The dessert is original. And the starters? – [[They are very original too!]]' },
            { t: 'item', n: 4, fr: '– Le melon est sucré. Et les pêches ? – [[_Elles sont aussi très sucrées !|Elles sont très sucrées aussi !|Elles aussi sont très sucrées !]]',
              en: '– The melon is sweet. And the peaches? – [[They are very sweet too!]]' }
          ],
          [
            { t: 'frame', title: { fr: 'Menu : 15 €', en: 'Menu: €15' }, body: [
              { t: 'line', fr: 'Entrées : Gaspacho vert\nCrevettes coco', en: 'Starters: Green gazpacho\nCoconut shrimp' },
              { t: 'line', fr: 'Plats : Poisson grillé/riz\nPoulet/frites', en: 'Mains: Grilled fish/rice\nChicken/fries' },
              { t: 'line', fr: 'Dessert : Fruits orange', en: 'Dessert: Orange fruits' }
            ] }
          ]
        ] }
      ] },

    { t: 'break' },
    { t: 'exercise', n: 5, id: 'p15e5',
      instr: { fr: 'Transformez selon le modèle.', en: 'Transform following the model.' },
      body: [
        { t: 'cols', cols: [
          [
            { t: 'item', n: 1, fr: 'Un pull léger. Des {{pulls légers.}}', en: 'A light sweater. Some {{light sweaters.}}' },
            { t: 'item', n: 2, fr: 'Un plat régional. Des [[plats régionaux]]', en: 'A regional dish. Some [[regional dishes]]' },
            { t: 'item', n: 3, fr: 'Un poisson grillé. Des [[poissons grillés]]', en: 'A grilled fish. Some [[grilled fish]]' },
            { t: 'item', n: 4, fr: 'Un sac marron. Des [[sacs marron]]', en: 'A brown bag. Some [[brown bags]]' },
            { t: 'item', n: 5, fr: 'Un gant vert foncé. Des [[gants vert foncé]]', en: 'A dark green glove. Some [[dark green gloves]]' }
          ],
          [
            { t: 'line', fr: 'Une robe {{légère.}}', en: 'A {{light}} dress.' },
            { t: 'line', fr: 'Une spécialité [[régionale]]', en: 'A [[regional]] specialty' },
            { t: 'line', fr: 'Une viande [[grillée]]', en: 'A [[grilled]] meat' },
            { t: 'line', fr: 'Une valise [[marron]]', en: 'A [[brown]] suitcase' },
            { t: 'line', fr: 'Une veste [[vert foncé]]', en: 'A [[dark green]] jacket' }
          ],
          [
            { t: 'line', fr: 'Des {{robes légères.}}', en: 'Some {{light dresses.}}' },
            { t: 'line', fr: 'Des [[spécialités régionales]]', en: 'Some [[regional specialties]]' },
            { t: 'line', fr: 'Des [[viandes grillées]]', en: 'Some [[grilled meats]]' },
            { t: 'line', fr: 'Des [[valises marron]]', en: 'Some [[brown suitcases]]' },
            { t: 'line', fr: 'Des [[vestes vert foncé]]', en: 'Some [[dark green jackets]]' }
          ]
        ] }
      ] },

    { t: 'exercise', n: 6, id: 'p15e6', free: true,
      instr: { fr: 'Décrivez les vêtements qui sont dans votre armoire.',
               en: 'Describe the clothes that are in your wardrobe.' },
      body: [
        { t: 'line',
          fr: '{{Des jeans beiges, des pulls bleu marine,}} [[_~des chemises blanches, des robes roses, une veste vert foncé et des chaussures marron.]]',
          en: '{{Beige jeans, navy blue sweaters,}} [[white shirts, pink dresses, a dark green jacket and brown shoes.]]' }
      ] }
  ]
});
