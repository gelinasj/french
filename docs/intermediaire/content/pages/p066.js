BOOK.page({
  page: 66,
  chapter: 14,
  kind: 'lesson',
  id: 'p66',
  title: { fr: 'L’heure et le temps (la météo)', en: 'Telling time and the weather' },
  blocks: [
    { t: 'box',
      fr: '– Quelle heure **est-il** ? – **Il est** 10 heures.\n– Quel temps **fait-il** ? – **Il fait** beau.',
      en: '– What time **is it**? – **It is** 10 o’clock.\n– What is the weather like (**fait-il**)? – **It is** nice out.' },

    { t: 'h', fr: 'L’heure', en: 'Telling time' },
    { t: 'li',
      fr: 'Pour dire l’heure, on utilise « **il est** », toujours au singulier, + heure :',
      en: 'To tell the time, we use “**il est**”, always in the singular, + hour:' },
    { t: 'brace', groups: [
      { lead: { fr: '*– **Il est***', en: '*– **It is***' }, items: [
        { fr: '***une** heure.*', en: '***one** o’clock.*' },
        { fr: '***dix** heures.*', en: '***ten** o’clock.*' } ] }
    ] },
    { t: 'li',
      fr: 'On indique les minutes après l’heure :',
      en: 'We indicate the minutes after the hour:' },
    { t: 'table', rows: [
      [ '8 h 00', { fr: '*huit heures*', en: '*eight o’clock*' },
        '9 h 00', { fr: '*neuf heures*', en: '*nine o’clock*' } ],
      [ '8 h 05', { fr: '*huit heures **cinq***', en: '*five past eight (huit heures **cinq**)*' },
        '8 h 55', { fr: '*neuf heures moins cinq*', en: '*five to nine (neuf heures moins cinq)*' } ],
      [ '8 h 10', { fr: '*huit heures **dix***', en: '*ten past eight (huit heures **dix**)*' },
        '8 h 50', { fr: '*neuf heures moins dix*', en: '*ten to nine (neuf heures moins dix)*' } ],
      [ '8 h 15', { fr: '*huit heures **et quart***', en: '*quarter past eight (huit heures **et quart**)*' },
        '8 h 45', { fr: '*neuf heures moins **le** quart*', en: '*quarter to nine (neuf heures moins **le** quart)*' } ],
      [ '8 h 30', { fr: '*huit heures **et demie***', en: '*half past eight (huit heures **et demie**)*' },
        '9 h 45', { fr: '*dix heures moins **le** quart*', en: '*quarter to ten (dix heures moins **le** quart)*' } ],
      [ { fr: '12 h = *midi*', en: '12:00 = *noon (midi)*' }, '',
        { fr: '24 h = *minuit*', en: '24:00 = *midnight (minuit)*' }, '' ]
    ] },
    { t: 'li',
      fr: '« **Demi** » s’accorde **après** le nom : *une **demi**-heure/une heure et **demie**.*',
      en: '“**Demi**” (half) agrees **after** the noun: *a half-hour (une **demi**-heure) / half past one (une heure et **demie**).*' },
    { t: 'li',
      fr: 'Pour les horaires officiels, on dit :',
      en: 'For official schedules (24-hour clock), we say:' },
    { t: 'ex', indent: true,
      fr: '20 h 25 : *vingt heures vingt-cinq*\u2003\u200317 h 15 : *dix-sept heures quinze*',
      en: '20:25: *twenty hours twenty-five (vingt heures vingt-cinq)*\u2003\u200317:15: *seventeen hours fifteen (dix-sept heures quinze)*' },

    { t: 'break' },
    { t: 'h', fr: 'Expressions utiles :', en: 'Useful expressions:' },
    { t: 'ex',
      fr: '*– Quelle heure **est-il** ?/**Vous avez** l’heure ? – Il est 7 h.*\n*– Tu as rendez-vous **à** quelle heure ? – **À** 8 h (du matin/du soir).*',
      en: '*– What time **is it**? / **Do you have** the time? – It’s 7 o’clock.*\n*– What time is your appointment (**à** quelle heure)? – **At** 8 o’clock (in the morning / in the evening).*' },
    { t: 'brace', groups: [
      { lead: { fr: '*– J’ai rendez-vous à 8 h.*', en: '*– I have an appointment at 8 o’clock.*' }, items: [
        { fr: '*Il est 7 h 45 : je suis **en avance**.*', en: '*It’s 7:45: I am **early**.*' },
        { fr: '*Il est 8 h : je suis **à l’heure**.*', en: '*It’s 8:00: I am **on time**.*' },
        { fr: '*Il est 8 h 15 : je suis **en retard**.*', en: '*It’s 8:15: I am **late**.*' } ] }
    ] },
    { t: 'ex',
      fr: '*Il est 5 h du matin : il est **tôt**.*\u2003\u2003*Il est minuit : il est **tard**.*',
      en: '*It’s 5 in the morning: it’s **early**.*\u2003\u2003*It’s midnight: it’s **late**.*' },

    { t: 'break' },
    { t: 'h', fr: '**Le temps** (la météo)', en: '**The weather** (la météo)' },
    { t: 'li',
      fr: 'Pour décrire le temps, on utilise les constructions impersonnelles :',
      en: 'To describe the weather, we use impersonal constructions:' },
    { t: 'cols', cols: [
      [
        { t: 'label', fr: '+ adjectif', en: '+ adjective' },
        { t: 'brace', groups: [
          { lead: { fr: '***Il fait***', en: '***Il fait***' }, items: [
            { fr: '*chaud.*', en: '*hot.*' },
            { fr: '*froid.*', en: '*cold.*' },
            { fr: '*beau.*', en: '*nice.*' },
            { fr: '*mauvais.*', en: '*bad.*' } ] }
        ] }
      ],
      [
        { t: 'label', fr: '+ nom', en: '+ noun' },
        { t: 'brace', groups: [
          { lead: { fr: '***Il y a***', en: '***Il y a***' }, items: [
            { fr: '*du soleil.*', en: '*sunshine (sunny).*' },
            { fr: '*du vent.*', en: '*wind (windy).*' },
            { fr: '*des nuages.*', en: '*clouds (cloudy).*' },
            { fr: '*du brouillard.*', en: '*fog (foggy).*' } ] }
        ] }
      ],
      [
        { t: 'label', fr: '+ verbe', en: '+ verb' },
        { t: 'brace', groups: [
          { lead: { fr: '***Il***', en: '***It***' }, items: [
            { fr: '*pleut.*', en: '*is raining.*' },
            { fr: '*neige.*', en: '*is snowing.*' },
            { fr: '*fait 10°.*', en: '*is 10°.*' } ] }
        ] }
      ]
    ] },
    { t: 'cols', cols: [
      [
        { t: 'li', icon: 'warn', fr: 'Dites :', en: 'Say:' },
        { t: 'ex', indent: true,
          fr: '*Aujourd’hui, il fait froid.*',
          en: '*Today, it is cold (il fait froid).*' }
      ],
      [
        { t: 'p', fr: 'Ne dites pas :', en: 'Do not say:' },
        { t: 'ex', indent: true,
          fr: '*Aujourd’hui, <s>c’est</s> froid, il <s>est</s> froid.*',
          en: '*Aujourd’hui, <s>c’est</s> froid, il <s>est</s> froid.*' }
      ]
    ] },

    { t: 'refs', items: [
      { fr: 'Partitif, p. 86', en: 'Partitive articles, p. 86', to: 'p86' }
    ] }
  ]
});
