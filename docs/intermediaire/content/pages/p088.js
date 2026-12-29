BOOK.page({
  page: 88,
  chapter: 19,
  kind: 'lesson',
  id: 'p88',
  title: { fr: 'Les quantités déterminées (ou exprimées)', en: 'Definite (or expressed) quantities' },
  blocks: [
    { t: 'box',
      fr: 'Je mange **beaucoup de** viande. Je bois **un peu de** vin.\nJe ne mange **pas de** gâteaux. Je ne bois **jamais de** café.',
      en: 'I eat **a lot of** meat. I drink **a little** wine.\nI do **not** eat **any** cakes. I **never** drink coffee.' },

    { t: 'h',
      fr: '« **DE** » remplace « du », « de la », « des » quand la quantité est **exprimée** :',
      en: '“**DE**” replaces “du”, “de la”, “des” when the quantity is **expressed**:' },
    { t: 'cols', cols: [
      [
        { t: 'table',
          rows: [
            [ { fr: '*un kilo*\n*cent grammes*\n*un demi-kilo*', en: '*a kilo*\n*a hundred grams*\n*half a kilo*' },
              { fr: '**de** *sucre*', en: '**of** *sugar*' } ]
          ] },
        { t: 'p', fr: '= quantité précise', en: '= exact quantity' }
      ],
      [
        { t: 'table',
          rows: [
            [ { fr: '*beaucoup*\n*un peu*\n*assez*', en: '*a lot*\n*a little*\n*enough*' },
              { fr: '**de** *sucre*', en: '**of** *sugar*' } ]
          ] },
        { t: 'p', fr: '= quantité globale', en: '= general quantity' }
      ],
      [
        { t: 'table',
          rows: [
            [ { fr: '*un morceau*\n*une cuillerée*\n*un paquet*', en: '*a lump*\n*a spoonful*\n*a packet*' },
              { fr: '**de** *sucre*', en: '**of** *sugar*' } ]
          ] },
        { t: 'p', fr: '= quantité-forme', en: '= container / shape quantity' }
      ]
    ] },
    { t: 'li', icon: 'warn', fr: 'Attention :', en: 'Note:' },
    { t: 'cols', cols: [
      [
        { t: 'label', fr: 'Dites :', en: 'Say:' },
        { t: 'ex', fr: '*Paul a beaucoup d’amis.*', en: '*Paul has many friends.*' }
      ],
      [
        { t: 'label', fr: 'Ne dites pas :', en: 'Don’t say:' },
        { t: 'ex', fr: '*Il a beaucoup <s>des</s> amis.*', en: '*Il a beaucoup <s>des</s> amis.*' }
      ]
    ] },

    { t: 'break' },
    { t: 'section', fr: 'La négation', en: 'Negation' },
    { t: 'h',
      fr: '« **DE** » remplace « du », « de la », « des » quand il y a une négation :',
      en: '“**DE**” replaces “du”, “de la”, “des” in negative sentences:' },
    { t: 'brace', groups: [
      { lead: { fr: '*Je n’achète*', en: '*I buy*' },
        items: [
          { fr: '**pas de** *viande.*', en: '**no** *meat.*' },
          { fr: '**jamais de** *poisson.*     (= quantité zéro)', en: '**never any** *fish.*     (= zero quantity)' },
          { fr: '**plus de** *fruits.*', en: '**no more** *fruit.*' }
        ] }
    ] },
    { t: 'li', icon: 'warn',
      fr: 'Mais on conserve le partitif quand il y a une opposition :',
      en: 'However, the partitive is kept when there is a contrast:' },
    { t: 'ex',
      fr: '*– C’est du miel ? – Non, ce n’est **pas du** miel, c’est **de la** confiture.*',
      en: '*– Is this honey? – No, it’s **not** honey, it’s jam.*' },

    { t: 'section', fr: 'Résumé', en: 'Summary' },
    { t: 'table',
      rows: [
        [
          { fr: '*– Est-ce qu’il y a*', en: '*– Is there / Are there*' },
          '',
          { fr: '**de la**\n**du**\n**des**', en: '**de la**\n**du**\n**des**' },
          { fr: '*viande ?*\n*café ?*\n*pommes ?*', en: '*meat?*\n*coffee?*\n*apples?*' },
          { fr: 'Quantité non **exprimée**', en: 'Unexpressed quantity' }
        ],
        [
          { fr: '*– Oui, il y a*', en: '*– Yes, there is / are*' },
          { fr: '*un kilo*\n*un paquet*\n*beaucoup*', en: '*a kilo*\n*a packet*\n*a lot*' },
          { fr: '**de**\n**de**\n**de**', en: '**de**\n**de**\n**de**' },
          { fr: '*viande.*\n*café.*\n*pommes.*', en: '*meat.*\n*coffee.*\n*apples.*' },
          { fr: 'Quantité **exprimée**', en: '**Expressed** quantity' }
        ],
        [
          { fr: '*– Non, il n’y a*', en: '*– No, there is / are*' },
          { fr: '*pas*\n*plus*', en: '*no*\n*no more*' },
          { fr: '**de**\n**de**\n**de**', en: '**de**\n**de**\n**de**' },
          { fr: '*viande.*\n*café.*\n*pommes.*', en: '*meat.*\n*coffee.*\n*apples.*' },
          { fr: 'ou négative', en: 'or negative' }
        ]
      ] },
    { t: 'li', icon: 'warn',
      fr: '« Besoin » et « envie » ne sont jamais suivis d’un partitif :',
      en: '“Besoin” (need) and “envie” (desire) are never followed by a partitive:' },
    { t: 'ex',
      fr: '*J’ai besoin **de** vacances. J’ai envie **de** soleil.*',
      en: '*I need a vacation. I feel like some sunshine.*' }
  ]
});
