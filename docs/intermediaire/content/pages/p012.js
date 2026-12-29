BOOK.page({
  page: 12,
  chapter: 2,
  kind: 'lesson',
  id: 'p12',
  title: { fr: 'Masculin et féminin des adjectifs', en: 'Masculine and feminine of adjectives' },
  blocks: [
    { t: 'box',
      fr: 'Paul est grand, blond et frisé.\nAnne est grand**e**, blond**e** et frisé**e**.',
      en: 'Paul is tall, blond and curly-haired.\nAnne is tall, blonde and curly-haired.' },

    { t: 'h',
      fr: 'En général, pour former le féminin des adjectifs, on ajoute « **-e** » au masculin :',
      en: 'In general, to form the feminine of adjectives, you add “**-e**” to the masculine:' },
    { t: 'cols', sizes: 'minmax(0,1fr) minmax(0,1fr) auto', cols: [
      [
        { t: 'label', fr: 'masculin', en: 'masculine' },
        { t: 'ex',
          fr: '*Paul est grand.*\n*Il est original.*\n*Il est marié.*',
          en: '*Paul is tall.*\n*He is original.*\n*He is married.*' }
      ],
      [
        { t: 'label', fr: 'féminin', en: 'feminine' },
        { t: 'ex',
          fr: '*Anne est grand**e**.*\n*Elle est original**e**.*\n*Elle est marié**e**.*',
          en: '*Anne is tall.*\n*She is original.*\n*She is married.*' }
      ],
      [
        { t: 'aside', fr: 'Règle générale :\nmasculin + -e', en: 'General rule:\nmasculine + -e' }
      ]
    ] },
    { t: 'li',
      fr: 'Si le masculin se termine par « **-e** », le féminin est identique :',
      en: 'If the masculine ends in “**-e**”, the feminine is identical:' },
    { t: 'cols', cols: [
      [ { t: 'ex', fr: '*Il est sympathique.*', en: '*He is nice.*' } ],
      [ { t: 'ex', fr: '*Elle est sympathique.*', en: '*She is nice.*' } ]
    ] },
    { t: 'li', icon: 'note',
      fr: 'Les finales « **-s** », « **-d** », « **-t** » sont muettes au masculin mais sonores au féminin, à cause du « **-e** » :',
      en: 'The final letters “**-s**”, “**-d**”, “**-t**” are silent in the masculine but pronounced in the feminine, because of the “**-e**”:' },
    { t: 'ex',
      fr: '*François est gran<s>d</s>, blon<s>d</s> et intelligen<s>t</s>.*\n*Françoise est gran**de**, blon**de** et intelligen**te**.*',
      en: '*François is tall, blond and intelligent.*\n*Françoise is tall, blonde and intelligent.*' },

    { t: 'h',
      fr: 'Parfois, on double la consonne finale au féminin :',
      en: 'Sometimes the final consonant is doubled in the feminine:' },
    { t: 'cols', sizes: 'minmax(0,1fr) minmax(0,1fr) auto', cols: [
      [
        { t: 'ex',
          fr: '*Giorgio est itali**en**.*\n*Il est mign**on**.*\n*Il est ponctu**el**.*',
          en: '*Giorgio is Italian.*\n*He is cute.*\n*He is punctual.*' }
      ],
      [
        { t: 'ex',
          fr: '*Bruna est itali**enne**.*\n*Elle est mign**onne**.*\n*Elle est ponctu**elle**.*',
          en: '*Bruna is Italian.*\n*She is cute.*\n*She is punctual.*' }
      ],
      [
        { t: 'aside', fr: '-en/-enne\n-on/-onne\n-el/-elle', en: '-en/-enne\n-on/-onne\n-el/-elle' }
      ]
    ] },

    { t: 'break' },
    { t: 'h',
      fr: 'Parfois, toute la finale change au féminin :',
      en: 'Sometimes the whole ending changes in the feminine:' },
    { t: 'cols', sizes: 'minmax(0,1fr) minmax(0,1fr) auto', cols: [
      [
        { t: 'ex',
          fr: '*Marc est sporti**f**.*\n*Il est séri**eux**.*\n*Il est rêv**eur**.*\n*Il est calcula**teur**.*\n*Il est étrang**er**.*\n*Il est discr**et**.*',
          en: '*Marc is athletic.*\n*He is serious.*\n*He is dreamy.*\n*He is calculating.*\n*He is foreign.*\n*He is discreet.*' }
      ],
      [
        { t: 'ex',
          fr: '*Cathy est sporti**ve**.*\n*Elle est séri**euse**.*\n*Elle est rêv**euse**.*\n*Elle est calcula**trice**.*\n*Elle est étrang**ère**.*\n*Elle est discr**ète**.*',
          en: '*Cathy is athletic.*\n*She is serious.*\n*She is dreamy.*\n*She is calculating.*\n*She is foreign.*\n*She is discreet.*' }
      ],
      [
        { t: 'aside',
          fr: '-f/-ve\n-eux/-euse\n-eur/-euse\n-teur/-trice\n-er/-ère\n-et/-ète',
          en: '-f/-ve\n-eux/-euse\n-eur/-euse\n-teur/-trice\n-er/-ère\n-et/-ète' }
      ]
    ] },

    { t: 'h', fr: '**Cas particuliers :**', en: '**Special cases:**' },
    { t: 'table',
      rows: [
        [ { fr: '*beau/belle*', en: '*beautiful, handsome*' },
          { fr: '*nouveau/nouvelle*', en: '*new*' },
          { fr: '*faux/fausse*', en: '*false*' },
          { fr: '*doux/douce*', en: '*soft, gentle*' },
          { fr: '*roux/rousse*', en: '*red-haired*' },
          { fr: '*jaloux/jalouse*', en: '*jealous*' } ],
        [ { fr: '*gentil/gentille*', en: '*kind, nice*' },
          { fr: '*vieux/vieille*', en: '*old*' },
          { fr: '*gros/grosse*', en: '*fat, big*' },
          { fr: '*bas/basse*', en: '*low*' },
          { fr: '*fou/folle*', en: '*crazy*' },
          { fr: '*long/longue*', en: '*long*' } ],
        [ { fr: '*frais/fraîche*', en: '*fresh, cool*' },
          { fr: '*sec/sèche*', en: '*dry*' },
          { fr: '*blanc/blanche*', en: '*white*' },
          { fr: '*grec/grecque*', en: '*Greek*' },
          { fr: '*public/publique*', en: '*public*' },
          '' ]
      ] },

    { t: 'refs', items: [
      { fr: 'Adjectifs de couleur, p. 14', en: 'Color adjectives, p. 14', to: 'p14' },
      { fr: 'Professions, p. 34', en: 'Professions, p. 34', to: 'p34' },
      { fr: 'Place des adjectifs, p. 54', en: 'Position of adjectives, p. 54', to: 'p54' }
    ] }
  ]
});
