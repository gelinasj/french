BOOK.page({
  page: 33,
  chapter: 5,
  kind: 'exercises',
  id: 'p33',
  title: { fr: 'Exercices', en: 'Exercises' },
  blocks: [
    { t: 'exercise', n: 1, id: 'p33e1',
      instr: { fr: 'Complétez avec « c’est » ou « ce sont ».', en: 'Complete with “c’est” or “ce sont”.' },
      body: [
        { t: 'line',
          fr: '– Ouvrez votre cadeau ! Qu’est-ce que c’est ? – {{C’est}} un stylo ! – {{Ce sont}} des stylos !',
          en: '– Open your gift! What is it? – {{It’s}} a pen! – {{They’re}} pens!' },
        { t: 'cols', cols: [
          [
            { t: 'line', fr: '– [[C’est]] un téléphone !', en: '– [[It’s]] a telephone!' },
            { t: 'line', fr: '– [[Ce sont]] des livres !', en: '– [[They’re]] books!' },
            { t: 'line', fr: '– [[Ce sont]] des gants !', en: '– [[They’re]] gloves!' },
            { t: 'line', fr: '– [[C’est]] un sac !', en: '– [[It’s]] a bag!' }
          ],
          [
            { t: 'line', fr: '– [[C’est]] une montre !', en: '– [[It’s]] a watch!' },
            { t: 'line', fr: '– [[C’est]] un parfum !', en: '– [[It’s]] a perfume!' },
            { t: 'line', fr: '– [[Ce sont]] des DVD !', en: '– [[They’re]] DVDs!' },
            { t: 'line', fr: '– [[Ce sont]] des rollers !', en: '– [[They’re]] rollerblades!' }
          ]
        ] }
      ] },

    { t: 'exercise', n: 2, id: 'p33e2', recap: true,
      instr: { fr: 'Associez les objets et les personnes, selon le modèle.', en: 'Match the objects and the people, following the model.' },
      body: [
        { t: 'cols', cols: [
          [
            { t: 'line', fr: '1. livre de grammaire\nprofesseur', en: '1. grammar book\nteacher' },
            { t: 'line', fr: '3. rollers\nétudiant', en: '3. rollerblades\nstudent' }
          ],
          [
            { t: 'line', fr: '2. casquette rouge\npetit garçon', en: '2. red cap\nlittle boy' },
            { t: 'line', fr: '4. jeux vidéo\nenfants', en: '4. video games\nchildren' }
          ]
        ] },
        { t: 'item', n: 1,
          fr: '– {{C’est un livre de grammaire. Je crois que c’est le livre du professeur.}}',
          en: '– {{It’s a grammar book. I think it’s the teacher’s book.}}' },
        { t: 'item', n: 2,
          fr: '– [[_C’est une casquette rouge. Je crois que c’est la casquette du petit garçon.|C’est une casquette rouge. Je crois que c’est la casquette rouge du petit garçon.]]',
          en: '– [[It’s a red cap. I think it’s the little boy’s cap.]]' },
        { t: 'item', n: 3,
          fr: '– [[_Ce sont des rollers. Je crois que ce sont les rollers de l’étudiant.]]',
          en: '– [[They’re rollerblades. I think they’re the student’s rollerblades.]]' },
        { t: 'item', n: 4,
          fr: '– [[_Ce sont des jeux vidéo. Je crois que ce sont les jeux vidéo des enfants.|Ce sont des jeux vidéo. Je crois que ce sont les jeux des enfants.]]',
          en: '– [[They’re video games. I think they’re the children’s video games.]]' }
      ] },

    { t: 'break' },
    { t: 'exercise', n: 3, id: 'p33e3',
      instr: { fr: 'Posez des questions avec « Qui est-ce ? » ou « Qu’est-ce que c’est ? ».', en: 'Ask questions with “Qui est-ce ?” or “Qu’est-ce que c’est ?”.' },
      body: [
        { t: 'frame', title: { fr: 'Album de photos', en: 'Photo album' }, body: [
          { t: 'cols', order: 'rows', cols: [
            [
              { t: 'line', fr: '– {{Qui est-ce ?}}', en: '– {{Who is it?}}' },
              { t: 'line', fr: '– {{Qu’est-ce que c’est ?}}', en: '– {{What is it?}}' },
              { t: 'line', fr: '– [[Qui est-ce ?]]', en: '– [[Who is it?]]' },
              { t: 'line', fr: '– [[Qui est-ce ?]]', en: '– [[Who is it?]]' },
              { t: 'line', fr: '– [[Qu’est-ce que c’est ?]]', en: '– [[What is it?]]' },
              { t: 'line', fr: '– [[Qui est-ce ?]]', en: '– [[Who is it?]]' },
              { t: 'line', fr: '– [[Qu’est-ce que c’est ?]]', en: '– [[What is it?]]' }
            ],
            [
              { t: 'line', fr: '– C’est ma grand-mère.', en: '– It’s my grandmother.' },
              { t: 'line', fr: '– C’est un éléphant, c’est une sculpture de Calder.', en: '– It’s an elephant, it’s a sculpture by Calder.' },
              { t: 'line', fr: '– C’est ma cousine Juliette.', en: '– It’s my cousin Juliette.' },
              { t: 'line', fr: '– C’est moi à 20 ans…', en: '– It’s me at 20 years old…' },
              { t: 'line', fr: '– C’est un ticket de train, c’est un souvenir !', en: '– It’s a train ticket, it’s a souvenir!' },
              { t: 'line', fr: '– Ce sont des copains : Yorgos et Elena.', en: '– They’re friends: Yorgos and Elena.' },
              { t: 'line', fr: '– C’est un coquillage.', en: '– It’s a seashell.' }
            ]
          ] }
        ] }
      ] },

    { t: 'break' },
    { t: 'exercise', n: 4, id: 'p33e4',
      instr: { fr: 'Donnez votre avis, selon le modèle.', en: 'Give your opinion, following the model.' },
      body: [
        { t: 'p',
          fr: 'reposant, <s>compliqué</s>, beau, simple, stressant, nécessaire, ennuyeux, passionnant, fatigant, difficile',
          en: 'relaxing, <s>complicated</s>, beautiful, simple, stressful, necessary, boring, fascinating, tiring, difficult' },
        { t: 'cols', cols: [
          [
            { t: 'item', n: 1, fr: 'Les femmes, {{c’est compliqué !}}', en: 'Women, {{it’s complicated!}}' },
            { t: 'item', n: 2, fr: 'La mer, [[_~c’est beau !]]', en: 'The sea, [[it’s beautiful!]]' },
            { t: 'item', n: 3, fr: 'La gymnastique, [[_~c’est fatigant !]]', en: 'Gymnastics, [[it’s tiring!]]' },
            { t: 'item', n: 4, fr: 'Les exercices, [[_~c’est difficile !]]', en: 'Exercises, [[it’s difficult!]]' }
          ],
          [
            { t: 'item', n: 5, fr: 'Le football, [[_~c’est passionnant !]]', en: 'Football, [[it’s fascinating!]]' },
            { t: 'item', n: 6, fr: 'L’argent, [[_~c’est nécessaire !]]', en: 'Money, [[it’s necessary!]]' },
            { t: 'item', n: 7, fr: 'Les embouteillages, [[_~c’est stressant !]]', en: 'Traffic jams, [[it’s stressful!]]' },
            { t: 'item', n: 8, fr: 'Les hommes, [[_~c’est simple !]]', en: 'Men, [[it’s simple!]]' }
          ]
        ] }
      ] },

    { t: 'exercise', n: 5, id: 'p33e5', free: true,
      instr: { fr: 'Donnez votre avis avec « c’est » ou « ce n’est pas ».', en: 'Give your opinion with “c’est” or “ce n’est pas”.' },
      body: [
        { t: 'cols', cols: [
          [
            { t: 'item', n: 1, fr: 'Le bruit, [[ce n’est pas|c’est]] agréable.', en: 'Noise [[is not]] pleasant.' },
            { t: 'item', n: 2, fr: 'La grammaire, [[c’est|ce n’est pas]] passionnant.', en: 'Grammar [[is]] fascinating.' }
          ],
          [
            { t: 'item', n: 3, fr: 'Le vin rouge, [[c’est|ce n’est pas]] bon pour la santé.', en: 'Red wine [[is]] good for your health.' },
            { t: 'item', n: 4, fr: 'Les langues étrangères, [[c’est|ce n’est pas]] utile.', en: 'Foreign languages [[are]] useful.' }
          ]
        ] }
      ] }
  ]
});
