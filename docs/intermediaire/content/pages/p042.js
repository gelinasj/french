BOOK.page({
  page: 42,
  chapter: 9,
  kind: 'lesson',
  id: 'p42',
  title: { fr: 'L’existence et l’identification', en: 'Existence and identification' },
  blocks: [
    { t: 'box',
      fr: 'Dans la rue, **il y a** une voiture verte. **C’est** une Jaguar.',
      en: 'In the street, **there is** a green car. **It’s** a Jaguar.' },
    { t: 'p',
      fr: 'Alors que de nombreuses langues (comme l’anglais, l’italien, etc.) utilisent le verbe « être » pour signaler l’existence d’une chose ou d’une personne, le français utilise la construction impersonnelle « il y a ».',
      en: 'While many languages (such as English, Italian, etc.) use the verb “to be” to indicate the existence of a thing or person, French uses the impersonal construction “il y a”.' },

    { t: 'h',
      fr: '« **IL Y A** » signale l’existence d’une personne ou d’une chose **dans un lieu** :',
      en: '“**IL Y A**” (there is / there are) indicates the existence of a person or thing **in a place**:' },
    { t: 'cols', sizes: 'auto minmax(0,1fr)', cols: [
      [
        { t: 'ex',
          fr: '***Dans la rue,***\n***Sur la place,***\n***Dans mon jardin,***',
          en: '***In the street,***\n***In the square,***\n***In my garden,***' }
      ],
      [
        { t: 'ex',
          fr: '***il y a** des arbres en fleurs.*',
          en: '***there are** trees in bloom.*' }
      ]
    ] },
    { t: 'cols', cols: [
      [
        { t: 'li', icon: 'warn', fr: 'Dites :', en: 'Say:' },
        { t: 'ex', indent: true,
          fr: '***Dans la rue**, il y a un…*',
          en: '***Dans la rue**, il y a un…* (In the street, there is a…)' }
      ],
      [
        { t: 'p', fr: 'Ne dites pas :', en: 'Do not say:' },
        { t: 'ex', indent: true,
          fr: '***Dans la rue**, <s>c’est</s> un…*',
          en: '***Dans la rue**, <s>c’est</s> un…*' }
      ]
    ] },
    { t: 'li',
      fr: '« **Il y a** » + nom est une construction impersonnelle toujours au **singulier** :',
      en: '“**Il y a**” + noun is an impersonal construction that is always **singular**:' },
    { t: 'brace', groups: [
      { lead: { fr: '*Dans la rue, **il y a***', en: '*In the street, **there is/are***' },
        items: [
          { fr: '***un** homme.*', en: '***one** man.*' },
          { fr: '***dix** hommes.*', en: '***ten** men.*' }
        ] }
    ] },
    { t: 'li',
      fr: 'Le lieu n’est pas nécessairement exprimé :',
      en: 'The place does not necessarily have to be stated:' },
    { t: 'ex', indent: true,
      fr: '*À huit heures, **il y a** un match de football.* (à la télévision/au stade, etc.)',
      en: '*At eight o’clock, **there is** a soccer match.* (on TV/at the stadium, etc.)' },

    { t: 'break' },
    { t: 'h',
      fr: '« **C’EST** » (singulier) et « **CE SONT** » (pluriel) identifient une chose ou une personne présente ou déjà présentée par le discours :',
      en: '“**C’EST**” (singular) and “**CE SONT**” (plural) identify a thing or person that is present or already introduced in the conversation:' },
    { t: 'brace', groups: [
      { lead: { fr: '*– Regarde,*', en: '*– Look,*' },
        items: [
          { fr: '***c’est un** cerisier du Japon.*', en: '***it’s a** Japanese cherry tree.*' },
          { fr: '***ce sont des** cerisiers du Japon.*', en: '***they’re** Japanese cherry trees.*' }
        ] }
    ] },
    { t: 'ex',
      fr: '*À Budapest, il y a un fleuve : **c’est** le Danube.*\n*Dans le bureau, il y a une dame blonde : **c’est** la secrétaire.*',
      en: '*In Budapest, there is a river: **it’s** the Danube.*\n*In the office, there is a blonde lady: **she’s** the secretary.*' },

    { t: 'refs', items: [
      { fr: '« C’est »/« Ce sont », p. 32', en: '“C’est”/“Ce sont”, p. 32', to: 'p32' },
      { fr: '« Il y a » et la négation, p. 50', en: '“Il y a” and negation, p. 50', to: 'p50' }
    ] }
  ]
});
