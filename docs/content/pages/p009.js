BOOK.page({
  page: 9,
  chapter: 1,
  kind: 'exercises',
  id: 'p9',
  title: { fr: 'Exercices', en: 'Exercises' },
  blocks: [
    { t: 'exercise', n: 1, id: 'p9e1',
      instr: { fr: '« Je suis » ou « Vous êtes ». Complétez. Créez d’autres dialogues.',
               en: '“Je suis” or “Vous êtes”. Complete. Create other dialogues.' },
      body: [
        { t: 'frame', title: { fr: 'Présentations', en: 'Introductions' }, body: [
          { t: 'cols', cols: [
            [
              { t: 'line', fr: '– Vous [[êtes]] d’où ?', en: '– Where [[are]] you from?' },
              { t: 'line', fr: '– [[Je]] suis anglais. Je [[suis]] de Londres.\nEt vous, vous [[êtes]] d’où ?',
                en: '– [[I]] am English. I [[am]] from London.\nAnd you, where [[are]] you from?' },
              { t: 'line', fr: '– [[Je]] suis d’Athènes, [[je]] [[suis]] grec.',
                en: '– [[I]] am from Athens, [[I]] [[am]] Greek.' }
            ],
            [
              { t: 'line', fr: '– Vous [[êtes]] marié ?', en: '– [[Are]] you married?' },
              { t: 'line', fr: '– Non, [[je]] [[suis]] célibataire.\nEt vous, [[vous]] [[êtes]] marié ?',
                en: '– No, [[I]] [[am]] single.\nAnd you, [[are]] [[you]] married?' },
              { t: 'line', fr: '– Oui, [[je]] [[suis]] marié.', en: '– Yes, [[I]] [[am]] married.' }
            ]
          ] }
        ] },
        { t: 'notes', id: 'p9e1-notes', rows: 3,
          placeholder: { fr: 'Créez d’autres dialogues…', en: 'Create other dialogues…' } }
      ] },

    { t: 'exercise', n: 2, id: 'p9e2',
      instr: { fr: 'Répondez aux questions au choix.', en: 'Answer the either-or questions.' },
      body: [
        { t: 'item', n: 1, fr: '– Vous êtes espagnol ou portugais, Luis ? – {{Je suis espagnol.}}',
          en: '– Are you Spanish or Portuguese, Luis? – {{I am Spanish.}}' },
        { t: 'item', n: 2, fr: '– Vous êtes de Madrid ou de Barcelone ? – [[_Je suis de Madrid.|Je suis de Barcelone.]]',
          en: '– Are you from Madrid or from Barcelona? – [[I am from Madrid.]]' },
        { t: 'item', n: 3, fr: '– Vous êtes étudiant ou professeur ? – [[_Je suis étudiant.|Je suis professeur.|Je suis étudiante.|Je suis professeure.]]',
          en: '– Are you a student or a teacher? – [[I am a student.]]' },
        { t: 'item', n: 4, fr: '– Vous êtes marié ou célibataire ? – [[_Je suis marié.|Je suis célibataire.|Je suis mariée.]]',
          en: '– Are you married or single? – [[I am married.]]' },
        { t: 'item', n: 5, fr: '– Vous êtes fatigué ou en forme ? – [[_Je suis fatigué.|Je suis en forme.|Je suis fatiguée.]]',
          en: '– Are you tired or feeling fine? – [[I am tired.]]' }
      ] },

    { t: 'break' },
    { t: 'exercise', n: 3, id: 'p9e3',
      instr: { fr: 'Complétez le dialogue avec « à », « de », « chez ».',
               en: 'Complete the dialogue with “à”, “de”, “chez”.' },
      body: [
        { t: 'line', fr: 'Paul : – Je suis en vacances {{à}} Nice. Et vous, vous êtes [[à]] Nice pour travailler ?',
          en: 'Paul: – I am on vacation {{in}} Nice. And you, are you [[in]] Nice for work?' },
        { t: 'line', fr: 'Aldo : – Non, je suis en vacances [[chez]] ma tante. Vous êtes [[à]] l’hôtel ou [[chez]] des amis ?',
          en: 'Aldo: – No, I am on vacation [[at]] my aunt’s. Are you [[at]] the hotel or [[with]] friends?' },
        { t: 'line', fr: 'Paul : – Je suis [[chez]] un ami d’enfance, Philippe Leroux. Vous êtes [[de]] quelle ville, Aldo ?',
          en: 'Paul: – I am staying [[with]] a childhood friend, Philippe Leroux. What city are you [[from]], Aldo?' },
        { t: 'line', fr: 'Aldo : – Je suis [[de]] Naples, mais je suis souvent [[à]] Rome pour mon travail.',
          en: 'Aldo: – I am [[from]] Naples, but I am often [[in]] Rome for my work.' },
        { t: 'line', fr: 'Paul : – Moi, je suis [[de]] Lyon, mais je suis très souvent [[à]] Paris pour mes affaires.',
          en: 'Paul: – Me, I am [[from]] Lyon, but I am very often [[in]] Paris on business.' }
      ] },

    { t: 'break' },
    { t: 'exercise', n: 4, id: 'p9e4',
      instr: { fr: 'Faites l’exercice selon le modèle. Présentez-vous.',
               en: 'Do the exercise following the model. Introduce yourself.' },
      body: [
        { t: 'table',
          head: [ { fr: 'Nom', en: 'Name' }, { fr: 'Nationalité', en: 'Nationality' },
                  { fr: 'Ville d’origine', en: 'Home city' }, { fr: 'Adresse actuelle', en: 'Current address' } ],
          rows: [
            [ 'Per Olsen', { fr: 'Danois', en: 'Danish' }, { fr: 'Copenhague', en: 'Copenhagen' }, { fr: 'Paris (hôtel Bréa)', en: 'Paris (Hôtel Bréa)' } ],
            [ 'Bruno Maggi', { fr: 'Italien', en: 'Italian' }, 'Florence', { fr: 'Londres (un ami)', en: 'London (a friend)' } ],
            [ 'Anne Briand', { fr: 'Belge', en: 'Belgian' }, { fr: 'Bruxelles', en: 'Brussels' }, { fr: 'New York (Astoria Hôtel)', en: 'New York (Astoria Hotel)' } ],
            [ 'Clément Monier', { fr: 'Français', en: 'French' }, 'Avignon', { fr: 'Marseille (des cousins)', en: 'Marseille (some cousins)' } ]
          ] },
        { t: 'item', n: 1,
          fr: '– {{Je m’appelle Per. Je suis danois. Je suis de Copenhague. Actuellement, je suis à l’hôtel Bréa, à Paris.}}',
          en: '– {{My name is Per. I am Danish. I am from Copenhagen. Currently, I am at the Hôtel Bréa, in Paris.}}' },
        { t: 'item', n: 2,
          fr: '– [[_Je m’appelle Bruno. Je suis italien. Je suis de Florence. Actuellement, je suis chez un ami, à Londres.|Je m’appelle Bruno Maggi. Je suis italien. Je suis de Florence. Actuellement, je suis chez un ami, à Londres.]]',
          en: '– [[My name is Bruno. I am Italian. I am from Florence. Currently, I am staying with a friend, in London.]]' },
        { t: 'item', n: 3,
          fr: '– [[_Je m’appelle Anne. Je suis belge. Je suis de Bruxelles. Actuellement, je suis à l’Astoria Hôtel, à New York.|Je m’appelle Anne Briand. Je suis belge. Je suis de Bruxelles. Actuellement, je suis à l’Astoria Hôtel, à New York.|Je m’appelle Anne. Je suis belge. Je suis de Bruxelles. Actuellement, je suis à l’hôtel Astoria, à New York.]]',
          en: '– [[My name is Anne. I am Belgian. I am from Brussels. Currently, I am at the Astoria Hotel, in New York.]]' },
        { t: 'item', n: 4,
          fr: '– [[_Je m’appelle Clément. Je suis français. Je suis d’Avignon. Actuellement, je suis chez des cousins, à Marseille.|Je m’appelle Clément Monier. Je suis français. Je suis d’Avignon. Actuellement, je suis chez des cousins, à Marseille.]]',
          en: '– [[My name is Clément. I am French. I am from Avignon. Currently, I am staying with cousins, in Marseille.]]' },
        { t: 'notes', id: 'p9e4-notes', rows: 3,
          placeholder: { fr: 'Présentez-vous…', en: 'Introduce yourself…' } }
      ] },

    { t: 'break' },
    { t: 'exercise', n: 5, id: 'p9e5', free: true,
      instr: { fr: 'Répondez librement aux questions.', en: 'Answer the questions freely.' },
      body: [
        { t: 'item', n: 1, fr: '– Vous êtes de Boston ? de Varsovie ? d’Athènes ? – [[_~Non, je suis de Montréal.]]',
          en: '– Are you from Boston? from Warsaw? from Athens? – [[No, I am from Montreal.]]' },
        { t: 'item', n: 2, fr: '– Actuellement, vous êtes à Oslo ? à Londres ? à Vienne ? – [[_~Non, actuellement, je suis à Paris.]]',
          en: '– Currently, are you in Oslo? in London? in Vienna? – [[No, currently I am in Paris.]]' },
        { t: 'item', n: 3, fr: '– Vous êtes chez vous ? au bureau ? à l’université ? au lycée ? – [[_~Je suis chez moi.]]',
          en: '– Are you at home? at the office? at the university? at high school? – [[I am at home.]]' }
      ] }
  ]
});
