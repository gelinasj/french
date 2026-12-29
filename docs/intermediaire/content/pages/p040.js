BOOK.page({
  page: 40,
  chapter: 8,
  kind: 'lesson',
  id: 'p40',
  title: { fr: 'Les démonstratifs', en: 'Demonstratives' },
  blocks: [
    { t: 'box',
      fr: '– Je voudrais **ce** gâteau, **cette** brioche et **ces** croissants.\n– Moi, je voudrais **celui-ci**, **celle-ci** et **ceux-ci**.',
      en: '– I would like **this** cake, **this** brioche and **these** croissants.\n– I would like **this one** (m.), **this one** (f.) and **these ones**.' },

    { t: 'section', fr: 'L’adjectif démonstratif', en: 'The demonstrative adjective' },
    { t: 'p',
      fr: '**L’adjectif démonstratif** s’accorde avec le nom.',
      en: '**The demonstrative adjective** agrees with the noun.' },

    { t: 'h',
      fr: 'Il désigne des choses ou des personnes **présentes**, proches ou lointaines :',
      en: 'It points to things or people that are **present**, nearby or far away:' },
    { t: 'brace', groups: [
      { lead: { fr: '*– Regarde,*', en: '*– Look at*' },
        items: [
          { fr: '***ce** pont !*', en: '***this/that** bridge!*' },
          { fr: '***cette** église !*', en: '***this/that** church!*' },
          { fr: '***ces** statues !*', en: '***these/those** statues!*' }
        ] }
    ] },
    { t: 'li',
      fr: 'Pour marquer l’éloignement, on ajoute « là-bas » :',
      en: 'To indicate distance, we add “là-bas” (over there):' },
    { t: 'ex', indent: true,
      fr: '*– Ce monument, **là-bas**, c’est l’Opéra.*',
      en: '*– That monument **over there** is the Opera House.*' },

    { t: 'h',
      fr: 'Il désigne une période de **temps** proche ou en cours :',
      en: 'It designates a nearby or current period of **time**:' },
    { t: 'ex',
      fr: '***ce** matin*   ***cette** semaine*   ***cet** été*',
      en: '***this** morning*   ***this** week*   ***this** summer*' },
    { t: 'li',
      fr: 'Avec « jours » et « mois », on ajoute « **-ci** » : *ce mois**-ci**.*',
      en: 'With “jours” (days) and “mois” (months), we add “**-ci**”: *ce mois**-ci*** (this month).' },
    { t: 'li',
      fr: 'Pour marquer l’éloignement, on ajoute « **-là** » : *ce mois**-là**.*',
      en: 'To indicate distance in time, we add “**-là**”: *ce mois**-là*** (that month).' },
    { t: 'li', icon: 'note',
      fr: 'La liaison avec voyelle ou « h » muet est obligatoire :',
      en: 'Liaison with a vowel or mute “h” is mandatory:' },
    { t: 'ex', indent: true,
      fr: '***ces**‿amis* [z]   ***ces**‿étudiants* [z]   Mais : *ces | **h**éros* (« h » aspiré)',
      en: '***ces**‿amis* [z] (these friends)   ***ces**‿étudiants* [z] (these students)   But: *ces | **h**éros* (aspirated “h”)' },
    { t: 'li',
      fr: '« Ce » devant voyelle ou « h » muet devient « **cet** » :',
      en: '“Ce” before a vowel or mute “h” becomes “**cet**”:' },
    { t: 'ex', indent: true,
      fr: '*<s>ce</s> ami* → ***cet** ami*   *<s>ce</s> homme* → ***cet** homme*   Mais : *ce | **h**éros* (« h » aspiré)',
      en: '*<s>ce</s> ami* → ***cet** ami* (this friend)   *<s>ce</s> homme* → ***cet** homme* (this man)   But: *ce | **h**éros* (aspirated “h”)' },

    { t: 'break' },
    { t: 'section', fr: 'Le pronom démonstratif', en: 'The demonstrative pronoun' },
    { t: 'p',
      fr: '**Le pronom démonstratif** permet d’éviter la répétition et s’utilise surtout composé avec « -ci » et « -là » :',
      en: '**The demonstrative pronoun** avoids repetition and is mainly used combined with “-ci” and “-là”:' },
    { t: 'table',
      head: [
        '',
        { fr: 'Adjectifs démonstratifs', en: 'Demonstrative adjectives' },
        { fr: 'Pronoms démonstratifs', en: 'Demonstrative pronouns' }
      ],
      rows: [
        [ { fr: 'masculin', en: 'masculine' },
          { fr: '***Ce** vélo est à Paul.*', en: '***This** bike belongs to Paul.*' },
          { fr: '***Celui**-ci/-là est à Léa.*', en: '***This/That one** belongs to Léa.*' } ],
        [ { fr: 'féminin', en: 'feminine' },
          { fr: '***Cette** moto est à Paul.*', en: '***This** motorbike belongs to Paul.*' },
          { fr: '***Celle**-ci/-là est à Léa.*', en: '***This/That one** belongs to Léa.*' } ],
        [ { fr: 'pluriel (masc.)', en: 'plural (masc.)' },
          { fr: '***Ces** vélos sont à Paul.*', en: '***These** bikes belong to Paul.*' },
          { fr: '***Ceux**-ci/-là sont à Léa.*', en: '***These/Those ones** belong to Léa.*' } ],
        [ { fr: 'pluriel (fém.)', en: 'plural (fem.)' },
          { fr: '***Ces** motos sont à Paul.*', en: '***These** motorbikes belong to Paul.*' },
          { fr: '***Celles**-ci/-là sont à Léa.*', en: '***These/Those ones** belong to Léa.*' } ]
      ] },

    { t: 'h',
      fr: '« **Celui de** », « **celle de** », etc., expriment la possession :',
      en: '“**Celui de**”, “**celle de**”, etc., express possession:' },
    { t: 'ex',
      fr: '*– À qui est ce vélo ? – C’est **celui de** Léa.*',
      en: '*– Whose bike is this? – It’s **Léa’s** (the one of Léa).*' }
  ]
});
