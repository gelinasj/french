BOOK.page({
  page: 123,
  chapter: 27,
  kind: 'exercises',
  id: 'p123',
  title: { fr: 'Exercices', en: 'Exercises' },
  blocks: [
    { t: 'exercise', n: 1, id: 'p123e1',
      instr: { fr: 'Répondez aux questions au choix, selon le modèle.',
               en: 'Answer the questions with your choice, following the model.' },
      body: [
        { t: 'line',
          fr: '– Vous vous levez tôt ou tard, le samedi ? – {{Le samedi, je me lève tard.}}',
          en: '– Do you get up early or late on Saturdays? – {{On Saturdays, I get up late.}}' },
        { t: 'item', n: 1,
          fr: '– Vous vous réveillez tôt ou tard, le matin ? – [[_~Le matin, je me réveille tôt.]]',
          en: '– Do you wake up early or late in the morning? – [[In the morning, I wake up early.]]' },
        { t: 'item', n: 2,
          fr: '– Vous vous préparez vite ou lentement ? – [[_~Je me prépare vite.]]',
          en: '– Do you get ready quickly or slowly? – [[I get ready quickly.]]' },
        { t: 'item', n: 3,
          fr: '– Vous vous couchez avant ou après minuit ? – [[_~Je me couche avant minuit.]]',
          en: '– Do you go to bed before or after midnight? – [[I go to bed before midnight.]]' },
        { t: 'item', n: 4,
          fr: '– Vous vous endormez facilement ou avec difficulté ? – [[_~Je m’endors facilement.]]',
          en: '– Do you fall asleep easily or with difficulty? – [[I fall asleep easily.]]' },
        { t: 'item', n: 5,
          fr: '– Vous vous souvenez de vos rêves ? Quelquefois ? Toujours ? – [[_~Je me souviens quelquefois de mes rêves.]]',
          en: '– Do you remember your dreams? Sometimes? Always? – [[I sometimes remember my dreams.]]' }
      ] },

    { t: 'break' },
    { t: 'exercise', n: 2, id: 'p123e2',
      instr: { fr: 'Complétez librement.', en: 'Complete freely.' },
      body: [
        { t: 'item', n: 1,
          fr: '– Paul se lève tard.\n– Et Pierre ? – {{Il se lève tôt.}}',
          en: '– Paul gets up late.\n– And Pierre? – {{He gets up early.}}' },
        { t: 'item', n: 2,
          fr: '– Nous nous couchons à minuit le samedi.\n– Et vos enfants ? – Ils [[_~se couchent à neuf heures.]]',
          en: '– We go to bed at midnight on Saturdays.\n– And your children? – They [[go to bed at nine o’clock.]]' },
        { t: 'item', n: 3,
          fr: '– Ma fille se parfume avec « Onyx ».\n– Et votre fils ? – Il [[_~se parfume avec « Eau Sauvage ».]]',
          en: '– My daughter wears “Onyx” perfume.\n– And your son? – He [[wears “Eau Sauvage” cologne.]]' },
        { t: 'item', n: 4,
          fr: '– Anne s’habille toujours en noir.\n– Et Julie ? – Elle [[_~s’habille souvent en rouge.]]',
          en: '– Anne always dresses in black.\n– And Julie? – She [[often dresses in red.]]' }
      ] },

    { t: 'exercise', n: 3, id: 'p123e3',
      instr: { fr: 'Mettez à la forme négative.', en: 'Put into the negative form.' },
      body: [
        { t: 'item', n: 1,
          fr: '– Tu t’intéresses au cricket ?\n– Non, je {{ne m’intéresse pas au cricket.}}',
          en: '– Are you interested in cricket?\n– No, I {{am not interested in cricket.}}' },
        { t: 'item', n: 2,
          fr: '– Tu t’énerves facilement ?\n– Non, je [[_ne m’énerve pas facilement.|ne m’énerve pas.]]',
          en: '– Do you get annoyed easily?\n– No, I [[don’t get annoyed easily.]]' },
        { t: 'item', n: 3,
          fr: '– Vous vous ennuyez en classe ?\n– Non, je [[_ne m’ennuie pas en classe.|ne m’ennuie pas.]]',
          en: '– Are you bored in class?\n– No, I [[am not bored in class.]]' },
        { t: 'item', n: 4,
          fr: '– Vous vous arrêtez à midi ?\n– Non, nous [[_ne nous arrêtons pas à midi.|ne nous arrêtons pas.]]',
          en: '– Do you stop at noon?\n– No, we [[don’t stop at noon.]]' }
      ] },

    { t: 'break' },
    { t: 'exercise', n: 4, id: 'p123e4',
      instr: { fr: 'Faites des phrases avec les verbes ci-dessous.',
               en: 'Make sentences with the verbs below.' },
      body: [
        { t: 'p',
          fr: 'se parfumer    se regarder    se tromper    s’énerver    <s>s’intéresser (à)</s>',
          en: 'to put on perfume    to look at oneself    to make a mistake    to get annoyed    <s>to be interested (in)</s>' },
        { t: 'item', n: 1,
          fr: 'Je {{m’intéresse}} beaucoup {{à}} la politique, c’est passionnant.',
          en: 'I {{am}} very {{interested in}} politics, it’s fascinating.' },
        { t: 'item', n: 2,
          fr: 'Mon mari [[se parfume]] tous les jours avec « Parfum d’Homme ».',
          en: 'My husband [[puts on cologne]] every day with “Parfum d’Homme”.' },
        { t: 'item', n: 3,
          fr: 'Les étudiants [[se trompent]] souvent quand ils parlent français.',
          en: 'Students often [[make mistakes]] when they speak French.' },
        { t: 'item', n: 4,
          fr: 'Vous êtes très calme : vous [[vous énervez]] rarement !',
          en: 'You are very calm: you rarely [[get annoyed]]!' },
        { t: 'item', n: 5,
          fr: 'Aline est coquette : elle [[se regarde]] souvent dans la glace.',
          en: 'Aline is vain: she often [[looks at herself]] in the mirror.' }
      ] },

    { t: 'exercise', n: 5, id: 'p123e5',
      instr: { fr: 'Complétez avec les pronoms et les négations manquants.',
               en: 'Complete with the missing pronouns and negations.' },
      body: [
        { t: 'frame', title: { fr: 'Père et fils', en: 'Father and son' }, body: [
          { t: 'line',
            fr: 'Je {{m’appelle}} Léo. Mon père [[s’]]appelle Max. [[Nous nous]] ressemblons beaucoup : [[nous nous]] habillons souvent de la même manière et [[nous nous]] intéressons aux mêmes choses. Souvent, on [[s’]]énerve quand on parle de politique, mais on [[ne se]] fâche pas vraiment. Comme je suis le plus têtu, je [[ne me]] laisse pas convaincre facilement et parfois je [[ne me]] contrôle plus, mais si on [[se]] bagarre beaucoup, tous les deux, on [[s’]]amuse aussi beaucoup !',
            en: 'My {{name is}} Léo. My father’s name [[is]] Max. [[We]] look a lot alike: [[we]] often dress the same way and [[we]] are interested in the same things. Often, we [[get]] annoyed when we talk about politics, but we [[don’t]] really get angry. Since I’m the most stubborn, I [[don’t]] let myself be convinced easily and sometimes I [[can’t]] control myself anymore, but even if we [[fight]] a lot, the two of us, we also [[have]] a lot of fun!' }
        ] }
      ] },

    { t: 'exercise', n: 6, id: 'p123e6', free: true,
      instr: { fr: 'Trouvez des verbes réciproques.', en: 'Find reciprocal verbs.' },
      body: [
        { t: 'line',
          fr: '**Les amoureux** : {{Ils s’aiment, ils se disputent, ils s’embrassent,}} [[_~ils se téléphonent, ils se regardent, ils se comprennent, ils se quittent.]]',
          en: '**Lovers**: {{They love each other, they argue, they kiss,}} [[they call each other, they look at each other, they understand each other, they break up.]]' }
      ] }
  ]
});
