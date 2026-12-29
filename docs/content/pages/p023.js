BOOK.page({
  page: 23,
  chapter: 4,
  kind: 'exercises',
  id: 'p23',
  title: { fr: 'Exercices', en: 'Exercises' },
  blocks: [
    { t: 'exercise', n: 1, id: 'p23e1',
      instr: { fr: 'Complétez, selon le modèle.', en: 'Complete, following the model.' },
      body: [
        { t: 'line', fr: 'Un étudiant chinois et {{une étudiante chinoise.}}', en: 'A Chinese student (m.) and {{a Chinese student (f.).}}' },
        { t: 'cols', cols: [
          [
            { t: 'item', n: 1, fr: 'Un homme seul et [[une femme seule]].', en: 'A lonely man and [[a lonely woman]].' },
            { t: 'item', n: 2, fr: 'Un homme élancé et [[une femme élancée]].', en: 'A slender man and [[a slender woman]].' },
            { t: 'item', n: 3, fr: 'Un chanteur grec et [[une chanteuse grecque]].', en: 'A Greek singer (m.) and [[a Greek singer (f.)]].' },
            { t: 'item', n: 4, fr: 'Un garçon sportif et [[une fille sportive]].', en: 'An athletic boy and [[an athletic girl]].' }
          ],
          [
            { t: 'item', n: 5, fr: 'Un joli garçon et [[une jolie fille]].', en: 'A handsome boy and [[a pretty girl]].' },
            { t: 'item', n: 6, fr: 'Un chat roux et [[une chatte rousse]].', en: 'A ginger tomcat and [[a ginger female cat]].' },
            { t: 'item', n: 7, fr: 'Un mari jaloux et [[une femme jalouse]].', en: 'A jealous husband and [[a jealous wife]].' },
            { t: 'item', n: 8, fr: 'Un serveur rêveur et [[une serveuse rêveuse]].', en: 'A dreamy waiter and [[a dreamy waitress]].' }
          ]
        ] }
      ] },

    { t: 'exercise', n: 2, id: 'p23e2',
      instr: { fr: 'Complétez les phrases suivantes.', en: 'Complete the following sentences.' },
      body: [
        { t: 'line', fr: 'Marc est un directeur compétent. Michèle {{est une directrice compétente.}}',
          en: 'Marc is a competent director. Michèle {{is a competent director.}}' },
        { t: 'item', n: 1, fr: 'Monsieur Yamamoto est un client important. Madame Lauder [[_est une cliente importante.]]',
          en: 'Mr. Yamamoto is an important client. Mrs. Lauder [[is an important client.]]' },
        { t: 'item', n: 2, fr: 'Gérard est un acteur français. Sophie [[_est une actrice française.]]',
          en: 'Gérard is a French actor. Sophie [[is a French actress.]]' },
        { t: 'item', n: 3, fr: 'Paolo est un champion de ski italien. Anna [[_est une championne de ski italienne.]]',
          en: 'Paolo is an Italian ski champion. Anna [[is an Italian ski champion.]]' },
        { t: 'item', n: 4, fr: 'Daniel est un chanteur canadien. Alanis [[_est une chanteuse canadienne.]]',
          en: 'Daniel is a Canadian singer. Alanis [[is a Canadian singer.]]' },
        { t: 'item', n: 5, fr: 'Yannick est un sportif émotif. Surya [[_est une sportive émotive.]]',
          en: 'Yannick is an emotional athlete. Surya [[is an emotional athlete.]]' },
        { t: 'item', n: 6, fr: 'Monsieur Leroy est un électeur conservateur. [[_Madame Leroy est une électrice conservatrice.|Sa femme est une électrice conservatrice.]]',
          en: 'Mr. Leroy is a conservative voter. [[Mrs. Leroy is a conservative voter.]]' },
        { t: 'item', n: 7, fr: 'Léonard est un créatif imaginatif. Sonia [[_est une créative imaginative.]]',
          en: 'Léonard is an imaginative creative. Sonia [[is an imaginative creative.]]' }
      ] },

    { t: 'break' },
    { t: 'exercise', n: 3, id: 'p23e3', recap: true,
      instr: { fr: 'Mettez tout le texte au féminin.', en: 'Put the whole text in the feminine.' },
      body: [
        { t: 'cols', cols: [
          [
            { t: 'frame', title: { fr: 'C’est ma vie', en: 'That’s my life' }, body: [
              { t: 'line', fr: 'J’ai un fils adolescent,', en: 'I have a teenage son,' },
              { t: 'line', fr: 'un mari toujours absent,', en: 'a husband who is always away,' },
              { t: 'line', fr: 'un voisin envahissant,', en: 'an intrusive neighbor (m.),' },
              { t: 'line', fr: 'un copain américain,', en: 'an American friend (m.),' },
              { t: 'line', fr: 'un chien végétarien,', en: 'a vegetarian dog (m.),' },
              { t: 'line', fr: 'un arrière-grand-père normand', en: 'a Norman great-grandfather' },
              { t: 'line', fr: 'et un cousin germain allemand.', en: 'and a German first cousin (m.).' }
            ] }
          ],
          [
            { t: 'frame', body: [
              { t: 'line', fr: '{{J’ai une fille adolescente,}}', en: '{{I have a teenage daughter,}}' },
              { t: 'line', fr: '[[_une femme toujours absente,]]', en: '[[a wife who is always away,]]' },
              { t: 'line', fr: '[[_une voisine envahissante,]]', en: '[[an intrusive neighbor (f.),]]' },
              { t: 'line', fr: '[[_une copine américaine,]]', en: '[[an American friend (f.),]]' },
              { t: 'line', fr: '[[_une chienne végétarienne,]]', en: '[[a vegetarian dog (f.),]]' },
              { t: 'line', fr: '[[_une arrière-grand-mère normande]]', en: '[[a Norman great-grandmother]]' },
              { t: 'line', fr: '[[_et une cousine germaine allemande.]]', en: '[[and a German first cousin (f.).]]' }
            ] }
          ]
        ] }
      ] },

    { t: 'exercise', n: 4, id: 'p23e4', free: true,
      instr: { fr: 'Cochez et complétez au masculin ou au féminin.', en: 'Check and complete in the masculine or feminine.' },
      body: [
        { t: 'p', fr: 'Êtes-vous un ☐ / une ☐', en: 'Are you a (m.) ☐ / a (f.) ☐' },
        { t: 'cols', cols: [
          [
            { t: 'line', fr: 'étudian[[t|te]] bavar[[&d|de]]', en: '[[talkative student]]' },
            { t: 'line', fr: 'gran[[d|de]] lect[[&eur|rice]]', en: '[[avid reader]]' },
            { t: 'line', fr: 'séduc[[teur|trice]] discr[[&et|ète]]', en: '[[discreet charmer]]' },
            { t: 'line', fr: 'conduc[[teur|trice]] agress[[&if|ive]]', en: '[[aggressive driver]]' }
          ],
          [
            { t: 'line', fr: 'consomma[[teur|trice]] compuls[[&if|ive]]', en: '[[compulsive consumer]]' },
            { t: 'line', fr: 'écologis[[te]] act[[if|ive]]', en: '[[active environmentalist]]' },
            { t: 'line', fr: 'amour[[eux|euse]] jal[[&oux|ouse]]', en: '[[jealous lover]]' },
            { t: 'line', fr: 'utilisat[[eur|rice]] d’Internet', en: '[[Internet user]]' }
          ],
          [
            { t: 'line', fr: 'citoy[[en|enne]] engag[[&é|ée]]', en: '[[engaged citizen]]' },
            { t: 'line', fr: 'élec[[teur|trice]] fid[[èle]]', en: '[[loyal voter]]' },
            { t: 'line', fr: 'specta[[teur|trice]] exigean[[&t|te]]', en: '[[demanding spectator]]' },
            { t: 'line', fr: 'ment[[eur|euse]] occasion[[&nel|nelle]]', en: '[[occasional liar]]' }
          ]
        ] }
      ] }
  ]
});
