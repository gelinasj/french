BOOK.page({
  page: 70,
  chapter: 15,
  kind: 'lesson',
  id: 'p70',
  title: { fr: 'Le pronom indéfini', en: 'The indefinite pronoun' },
  blocks: [
    { t: 'box',
      fr: 'Les étudiants sont **tous** sympathiques. **Certains** sont très jeunes. **D’autres** plus âgés. **Quelques-uns** sont bilingues.',
      en: 'The students are **all** friendly. **Some** are very young. **Others** are older. **A few** are bilingual.' },

    { t: 'p',
      fr: '**Le pronom indéfini** de quantité est identique à l’adjectif, sauf « quelques-un(e)s » et « chacun(e) » :',
      en: '**The indefinite pronoun** of quantity is identical to the adjective, except for “quelques-un(e)s” (a few) and “chacun(e)” (each one):' },
    { t: 'ex',
      fr: '*Parmi les étudiant(e)s,*',
      en: '*Among the students,*' },
    { t: 'cols', cols: [
      [
        { t: 'ex', indent: true,
          fr: '***plusieurs** sont scandinaves,*\n***certain(e)s** sont danois(e)s,*\n***d’autres** sont suédois(e)s,*\n***aucun(e)** n’est français(e).*',
          en: '***several** are Scandinavian,*\n***some** are Danish,*\n***others** are Swedish,*\n***none** is French.*' }
      ],
      [
        { t: 'ex', indent: true,
          fr: '***quelques-un(e)s** sont bilingues,*\n***chacun(e)** est intéressant(e),*',
          en: '***a few** are bilingual,*\n***each one** is interesting,*' }
      ]
    ] },

    { t: 'h',
      fr: '« **Tous** »/« **toutes** » se placent le plus souvent après le verbe :',
      en: '“**Tous**”/“**toutes**” are most often placed after the verb:' },
    { t: 'ex',
      fr: '*Ils sont **tous** sympathiques. Elles sont **toutes** sympathiques.*',
      en: '*They are **all** friendly (m.). They are **all** friendly (f.).*' },
    { t: 'li', icon: 'note',
      fr: 'On prononce le « s » du pronom « tous », mais pas le « s » de l’adjectif :',
      en: 'You pronounce the “s” of the pronoun “tous”, but not the “s” of the adjective:' },
    { t: 'cols', cols: [
      [
        { t: 'ex', indent: true,
          fr: '*Tou<s>s</s> les étudiants sont là.*\n/tou/ adjectif',
          en: '*All the students are here.*\n/tu/ adjective' }
      ],
      [
        { t: 'ex', indent: true,
          fr: '*Ils sont **tous** là.*\n/tous/ pronom',
          en: '*They are **all** here.*\n/tus/ pronoun' }
      ]
    ] },
    { t: 'li', icon: 'warn',
      fr: '« **Tout** » pronom neutre renvoie à des **choses** :',
      en: 'The neuter pronoun “**Tout**” (everything) refers to **things**:' },
    { t: 'ex', indent: true,
      fr: '***Tout** va bien. Je comprends **tout**.*',
      en: '***Everything** is going well. I understand **everything**.*' },
    { t: 'li', fr: 'On dit :', en: 'We say:' },
    { t: 'table', rows: [
      [ { fr: '*Merci pour **tout**.*', en: '*Thank you for **everything**.*' },
        { fr: '(toutes les choses)', en: '(all things)' } ],
      [ { fr: '*Merci à **tous**.*', en: '*Thank you **all** / **everyone**.*' },
        { fr: '(toutes les personnes)', en: '(all people)' } ]
    ] },

    { t: 'break' },
    { t: 'section',
      fr: '« Quelqu’un », « quelque chose », « quelque part »',
      en: '“Quelqu’un”, “quelque chose”, “quelque part”' },
    { t: 'p',
      fr: '« Quelqu’un », « quelque chose », « quelque part » indiquent une personne, une chose, un lieu non identifiés :',
      en: '“Quelqu’un” (someone), “quelque chose” (something), “quelque part” (somewhere) indicate an unidentified person, thing, or place:' },
    { t: 'table',
      head: [ { fr: 'pronoms', en: 'pronouns' }, { fr: 'questions', en: 'questions' }, { fr: 'contraires', en: 'opposites' } ],
      rows: [
        [ { fr: '*J’attends **quelqu’un**.*', en: '*I’m waiting for **someone**.*' },
          { fr: 'Qui ?', en: 'Who?' },
          { fr: 'Personne', en: 'Nobody (*Personne*)' } ],
        [ { fr: '*Je cherche **quelque chose**.*', en: '*I’m looking for **something**.*' },
          { fr: 'Quoi ?', en: 'What?' },
          { fr: 'Rien', en: 'Nothing (*Rien*)' } ],
        [ { fr: '*Je vais **quelque part**.*', en: '*I’m going **somewhere**.*' },
          { fr: 'Où ?', en: 'Where?' },
          { fr: 'Nulle part', en: 'Nowhere (*Nulle part*)' } ]
      ] },
    { t: 'li',
      fr: 'Quand ces pronoms sont suivis d’un adjectif, on ajoute « de » :',
      en: 'When these pronouns are followed by an adjective, we add “de”:' },
    { t: 'ex', indent: true,
      fr: '*quelqu’un **de** bien*\n*quelque chose **de** nouveau*\n*rien **de** spécial*',
      en: '*someone good (quelqu’un **de** bien)*\n*something new (quelque chose **de** nouveau)*\n*nothing special (rien **de** spécial)*' },
    { t: 'li', icon: 'warn',
      fr: 'Ces pronoms sont invariables :',
      en: 'These pronouns are invariable:' },
    { t: 'table', rows: [
      [ { fr: '*Paul est **quelqu’un** d’intelligent.*', en: '*Paul is **someone** intelligent.*' },
        { fr: '(Paul = homme)', en: '(Paul = man)' } ],
      [ { fr: '*Marie est **quelqu’un** d’intelligent.*', en: '*Marie is **someone** intelligent.*' },
        { fr: '(Marie = femme)', en: '(Marie = woman)' } ]
    ] },

    { t: 'refs', items: [
      { fr: '« Beaucoup »/« Peu », p. 82', en: '“Beaucoup” / “Peu”, p. 82', to: 'p82' },
      { fr: '« En », p. 90', en: '“En”, p. 90', to: 'p90' },
      { fr: 'Négation, p. 152', en: 'Negation, p. 152', to: 'p152' }
    ] }
  ]
});
