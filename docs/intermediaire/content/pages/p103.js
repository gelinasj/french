BOOK.page({
  page: 103,
  chapter: 23,
  kind: 'exercises',
  id: 'p103',
  title: { fr: 'Exercices', en: 'Exercises' },
  blocks: [
    { t: 'exercise', n: 1, id: 'p103e1',
      instr: { fr: 'Répondez aux questions, selon le modèle.', en: 'Answer the questions, following the model.' },
      body: [
        { t: 'item', n: 1,
          fr: 'Vous allez à la mer ou à la montagne en été ? – {{Je vais à la mer.}}',
          en: 'Do you go to the sea or to the mountains in summer? – {{I go to the sea.}}' },
        { t: 'item', n: 2,
          fr: 'Vous allez au restaurant ou à la cantine à midi ? – [[_Je vais au restaurant.|Je vais à la cantine.]]',
          en: 'Do you go to the restaurant or to the cafeteria at noon? – [[I go to the restaurant.]]' },
        { t: 'item', n: 3,
          fr: 'Vous allez à la piscine ou au bureau le matin ? – [[_Je vais au bureau.|Je vais à la piscine.]]',
          en: 'Do you go to the swimming pool or to the office in the morning? – [[I go to the office.]]' },
        { t: 'item', n: 4,
          fr: 'Vous allez chez l’épicier ou au supermarché ? – [[_Je vais au supermarché.|Je vais chez l’épicier.]]',
          en: 'Do you go to the grocer’s or to the supermarket? – [[I go to the supermarket.]]' },
        { t: 'item', n: 5,
          fr: 'Vous allez dans une école de langue ou chez un professeur ? – [[_Je vais dans une école de langue.|Je vais chez un professeur.]]',
          en: 'Do you go to a language school or to a teacher’s? – [[I go to a language school.]]' }
      ] },

    { t: 'exercise', n: 2, id: 'p103e2', recap: true,
      instr: { fr: 'Faites des phrases en utilisant « avoir mal à » et « aller », selon le modèle.',
               en: 'Make sentences using “avoir mal à” and “aller”, following the model.' },
      body: [
        { t: 'cols', sizes: 'auto auto minmax(0,1fr)', cols: [
          [
            { t: 'line', fr: 'gorge\ndents\nyeux\ndos', en: 'throat\nteeth\neyes\nback' }
          ],
          [
            { t: 'line', fr: 'dentiste\nophtalmo(logue)\nmédecin\nkiné(sithérapeute)', en: 'dentist\nophthalmologist\ndoctor\nphysiotherapist' }
          ],
          [
            { t: 'line', fr: '{{Quand j’ai mal à la gorge, je vais chez le médecin.}}', en: '{{When I have a sore throat, I go to the doctor.}}' },
            { t: 'line', fr: '[[_Quand j’ai mal aux dents, je vais chez le dentiste.]]', en: '[[When I have a toothache, I go to the dentist.]]' },
            { t: 'line', fr: '[[_Quand j’ai mal aux yeux, je vais chez l’ophtalmologue.|Quand j’ai mal aux yeux, je vais chez l’ophtalmo.]]', en: '[[When my eyes hurt, I go to the ophthalmologist.]]' },
            { t: 'line', fr: '[[_Quand j’ai mal au dos, je vais chez le kinésithérapeute.|Quand j’ai mal au dos, je vais chez le kiné.]]', en: '[[When my back hurts, I go to the physiotherapist.]]' }
          ]
        ] }
      ] },

    { t: 'break' },
    { t: 'exercise', n: 3, id: 'p103e3', recap: true,
      instr: { fr: 'Complétez les phrases, selon le modèle.', en: 'Complete the sentences, following the model.' },
      body: [
        { t: 'item', n: 1, fr: 'Ils {{vont}} {{en}} Corse {{en}} ferry.', en: 'They {{go}} {{to}} Corsica {{by}} ferry.' },
        { t: 'item', n: 2, fr: 'Vous [[allez]] [[en]] Belgique [[en]] train ?', en: 'Are you [[going]] [[to]] Belgium [[by]] train?' },
        { t: 'item', n: 3, fr: 'Il [[va]] [[en]] Angola [[en]] bateau.', en: 'He [[goes]] [[to]] Angola [[by]] boat.' },
        { t: 'item', n: 4, fr: 'Elles [[vont]] [[au]] Mexique [[en]] avion.', en: 'They [[go]] [[to]] Mexico [[by]] plane.' },
        { t: 'item', n: 5, fr: 'Tu [[vas]] [[en]] Hollande [[en]] car ?', en: 'Are you [[going]] [[to]] Holland [[by]] coach?' },
        { t: 'item', n: 6, fr: 'Nous [[allons]] [[au]] Portugal [[en]] voiture.', en: 'We [[go]] [[to]] Portugal [[by]] car.' }
      ] },

    { t: 'exercise', n: 4, id: 'p103e4', recap: true, free: true,
      instr: { fr: 'Cherchez des moyens de transport.', en: 'Find means of transport.' },
      body: [
        { t: 'p',
          fr: 'voiture – bus – camion – pousse-pousse – train – stop – métro – pied – tuk-tuk – cheval – rollers – bicyclette – canoë – trottinette – ski',
          en: 'car – bus – truck – rickshaw – train – hitchhiking – subway – foot – tuk-tuk – horse – rollerblades – bicycle – canoe – scooter – ski' },
        { t: 'line',
          fr: '{{On peut voyager en camion,}} [[_~en bus, en train, en métro, en voiture, en stop, en pousse-pousse, en tuk-tuk, en rollers, en canoë, en trottinette, à pied, à cheval, à bicyclette et à ski.]]',
          en: '{{You can travel by truck,}} [[by bus, by train, by subway, by car, by hitchhiking, by rickshaw, by tuk-tuk, on rollerblades, by canoe, by scooter, on foot, on horseback, by bicycle and on skis.]]' },
        { t: 'notes', id: 'p103e4-notes', rows: 2,
          placeholder: { fr: 'Ajoutez d’autres moyens de transport…', en: 'Add other means of transport…' } }
      ] },

    { t: 'break' },
    { t: 'exercise', n: 5, id: 'p103e5', recap: true,
      instr: { fr: 'Complétez le texte avec « aller », les prépositions et les articles manquants.',
               en: 'Complete the text with “aller”, the missing prepositions and articles.' },
      body: [
        { t: 'item', n: 1,
          fr: 'Ma femme et moi, nous {{allons au}} bureau [[en]] voiture, mon fils [[va à l’]]université [[en]] bus et ma fille [[va à l’]]école [[à]] pied.',
          en: 'My wife and I {{go to the}} office [[by]] car, my son [[goes to]] university [[by]] bus and my daughter [[goes to]] school [[on]] foot.' },
        { t: 'item', n: 2,
          fr: 'Quand nous [[allons en]] Grèce, nous [[allons]] d’Athènes à Héraklion [[en]] avion, d’Héraklion à Santorin [[en]] bateau et nous [[allons]] du port [[au]] village [[à]] cheval, ou plutôt [[à]] dos d’âne. Ensuite, nous circulons dans l’île [[en]] jeep, [[à]] bicyclette ou [[à]] pied.',
          en: 'When we [[go to]] Greece, we [[go]] from Athens to Heraklion [[by]] plane, from Heraklion to Santorini [[by]] boat and we [[go]] from the port [[to the]] village [[on]] horseback, or rather [[on]] donkeyback. Then we get around the island [[by]] jeep, [[by]] bicycle or [[on]] foot.' },
        { t: 'item', n: 3,
          fr: 'L’hiver, les enfants [[vont]] [[à la]] montagne, [[dans les]] Alpes. Au printemps, ils [[vont]] [[à la]] campagne, [[en]] Provence ou [[dans les]] Cévennes.',
          en: 'In winter, the children [[go]] [[to the]] mountains, [[in the]] Alps. In spring, they [[go]] [[to the]] countryside, [[in]] Provence or [[in the]] Cévennes.' }
      ] },

    { t: 'exercise', n: 6, id: 'p103e6', recap: true, free: true,
      instr: { fr: 'Décrivez vos déplacements habituels (destinations et moyens de transport).',
               en: 'Describe your usual trips (destinations and means of transport).' },
      body: [
        { t: 'line',
          fr: '– dans la journée : {{À huit heures, je vais à l’université en métro. À midi,}} [[_~je vais au restaurant à pied. Le soir, je rentre chez moi en bus.]]',
          en: '– during the day: {{At eight o’clock, I go to the university by subway. At noon,}} [[I go to the restaurant on foot. In the evening, I go home by bus.]]' },
        { t: 'line',
          fr: '– dans l’année : {{En juillet,}} [[_~je vais en Espagne en train et en hiver, je vais à la montagne en voiture.]]',
          en: '– during the year: {{In July,}} [[I go to Spain by train and in winter, I go to the mountains by car.]]' }
      ] }
  ]
});
