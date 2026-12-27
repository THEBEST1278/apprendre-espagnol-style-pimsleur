// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means
//   parts: the pieces it is built from: [Spanish, pronunciation, meaning of the piece on its own]
//   note:  optional; the story behind it, or other words built the same way
window.ETYMOLOGY = {
  'adiós': { en: 'au revoir, adieu', parts: [['a', 'a', 'à'], ['Dios', 'dyoss', 'Dieu']], note: 'Adiós, c\'est exactement adieu : (je te confie) à Dieu. Mais au Mexique, on le dit tous les jours.' },
  'bienvenido': { en: 'bienvenue (à un homme)', parts: [['bien', 'byènn', 'bien'], ['venido', 'bé-NI-do', 'venu']], note: 'Bien venu, comme le français bienvenue. À une femme : bienvenida.' },
  'bienvenida': { en: 'bienvenue (à une femme)', parts: [['bien', 'byènn', 'bien'], ['venida', 'bé-NI-da', 'venu']] },
  'ojalá': { en: 'j\'espère, pourvu que', parts: [['ojalá', 'o-kha-LA', 'de l\'arabe : si Dieu le veut']], note: 'On a parlé arabe en Espagne pendant huit cents ans, et des milliers de mots sont restés : almohada, oreiller ; azúcar, sucre ; aceite, huile.' },
  'azúcar': { en: 'sucre', parts: [['azúcar', 'a-SOU-kar', 'de l\'arabe as-sukkar']], note: 'Les mots qui commencent par a- ou al- viennent souvent de l\'arabe, où al est l\'article. Le français en a aussi : alcool, algèbre.' },
  'cacahuate': { en: 'cacahuète', parts: [['cacahuate', 'ka-ka-WA-té', 'du nahuatl tlālcacahuatl, cacao de terre']], note: 'Le nahuatl, la langue des Aztèques, a aussi donné au français cacahuète, chocolat, tomate et avocat.' },
  'jitomate': { en: 'tomate', parts: [['jitomate', 'khi-to-MA-té', 'du nahuatl xictomatl, tomate à nombril']], note: 'Tomate tout seul, au Mexique, c\'est la tomatille verte.' },
  'tianguis': { en: 'marché en plein air', parts: [['tianguis', 'TYANN-guiss', 'du nahuatl tianquiztli, marché']], note: 'Les marchés aztèques ont émerveillé les Espagnols à leur arrivée ; le mot est resté.' },
  'zócalo': { en: 'place principale', parts: [['zócalo', 'SO-ka-lo', 'socle, la base d\'une statue']], note: 'Sur la grande place de Mexico, il n\'y avait autrefois que le socle d\'un monument prévu. Les gens l\'appelaient el zócalo, le socle, et le nom est passé à toutes les places.' },
  'cumpleaños': { en: 'anniversaire', parts: [['cumple', 'KOUMM-plé', 'accomplit'], ['años', 'A-gnoss', 'années']], note: 'Le jour où tu accomplis tes années.' },
  'desayuno': { en: 'petit déjeuner', parts: [['des-', 'dèss', 'dé-, défaire'], ['ayuno', 'a-YOU-no', 'jeûne']], note: 'Rompre le jeûne, exactement comme le français déjeuner.' },
  'contraseña': { en: 'mot de passe', parts: [['contra', 'KONN-tra', 'contre'], ['seña', 'SÉ-gna', 'signe']], note: 'Un contre-signe : le mot que demandait la sentinelle.' },
  'aeropuerto': { en: 'aéroport', parts: [['aero', 'a-É-ro', 'air'], ['puerto', 'PWÈR-to', 'port']] },
  'pasaporte': { en: 'passeport', parts: [['pasa', 'PA-sa', 'passe'], ['porte', 'POR-té', 'port, porte']] },
  'despacio': { en: 'lentement', parts: [['de', 'dé', 'avec'], ['espacio', 'èss-PA-syo', 'espace']], note: 'Avec de l\'espace, sans se presser.' },
  'domingo': { en: 'dimanche', parts: [['domingo', 'do-MINN-go', 'du latin dominicus, (jour) du Seigneur']], note: 'Sábado vient de sabbat. De lundi à vendredi, comme en français, les jours portent le nom de la Lune (lunes), Mars (martes), Mercure (miércoles), Jupiter (jueves) et Vénus (viernes).' },
  'miércoles': { en: 'mercredi', parts: [['miércoles', 'MYÈR-ko-lèss', '(jour) de Mercure']] },
  'mañana': { en: 'demain ; matin', parts: [['mañana', 'ma-GNA-na', 'du latin (hora) maneana, une heure matinale']], note: 'Le même mot veut dire matin (la mañana) et demain (mañana) : ce qui vient au matin.' },
  'ahorita': { en: 'tout de suite ; dans un moment', parts: [['ahora', 'a-O-ra', 'maintenant'], ['-ita', 'I-ta', 'petit, -ette']], note: 'Un petit maintenant. Les Mexicains ajoutent -ito et -ita partout, comme le français -ette dans maisonnette : cafecito, poquito.' },
  'vámonos': { en: 'on y va !', parts: [['vamos', 'BA-moss', 'nous allons, allons'], ['nos', 'noss', 'nous']], note: 'Allons-nous-en : le s de vamos tombe devant nos.' },
};

// Word patterns: how words change from French to Spanish, and the false friends (Words › Families).
//   { root: the Spanish side, en: the French side, note (optional), words: [[Spanish, pronunciation, meaning], ...] }
window.ROOTS = [
  { root: '-ción', en: 'français -tion', words: [['información', 'inn-for-ma-SYONN', 'information'], ['estación', 'èss-ta-SYONN', 'station ; gare'], ['nación', 'na-SYONN', 'nation'], ['reservación', 'rré-sèr-ba-SYONN', 'réservation'], ['educación', 'é-dou-ka-SYONN', 'éducation ; bonnes manières']] },
  { root: '-dad', en: 'français -té', words: [['universidad', 'ou-ni-bèr-si-DAD', 'université'], ['calidad', 'ka-li-DAD', 'qualité'], ['posibilidad', 'po-si-bi-li-DAD', 'possibilité'], ['ciudad', 'syou-DAD', 'ville, cité']] },
  { root: '-mente', en: 'français -ment', words: [['normalmente', 'nor-mal-MÈNN-té', 'normalement'], ['exactamente', 'èk-sak-ta-MÈNN-té', 'exactement'], ['finalmente', 'fi-nal-MÈNN-té', 'finalement'], ['rápidamente', 'RRA-pi-da-MÈNN-té', 'rapidement']] },
  { root: '-oso', en: 'français -eux', note: 'Pour une femme : -osa, comme -euse.', words: [['delicioso', 'dé-li-SYO-so', 'délicieux'], ['nervioso', 'nèr-BYO-so', 'nerveux'], ['generoso', 'khé-né-RO-so', 'généreux'], ['famoso', 'fa-MO-so', 'célèbre, fameux']] },
  { root: 'es-', en: 'français é-', note: 'L\'espagnol a gardé le s que le français a perdu : l\'accent de é en est la trace.', words: [['escuela', 'èss-KWÉ-la', 'école'], ['estudiante', 'èss-tou-DYANN-té', 'étudiant, étudiante'], ['estado', 'èss-TA-do', 'état'], ['espina', 'èss-PI-na', 'épine']] },
  { root: 'ca-', en: 'français ch-', note: 'Là où le français a ch, l\'espagnol a souvent gardé le c dur du latin.', words: [['castillo', 'kass-TI-yo', 'château'], ['caballo', 'ka-BA-yo', 'cheval'], ['cantar', 'kann-TAR', 'chanter'], ['caro', 'KA-ro', 'cher']] },
  { root: 'h-', en: 'français f-', note: 'Le f du latin est devenu un h muet en espagnol ; le français l\'a gardé.', words: [['hacer', 'a-SÈR', 'faire'], ['hijo', 'I-kho', 'fils'], ['hoja', 'O-kha', 'feuille'], ['harina', 'a-RI-na', 'farine'], ['horno', 'OR-no', 'four']] },
  { root: '-ía, -ia', en: 'français -ie', words: [['tecnología', 'tèk-no-lo-KHI-a', 'technologie'], ['energía', 'é-nèr-KHI-a', 'énergie'], ['farmacia', 'far-MA-sya', 'pharmacie'], ['policía', 'po-li-SI-a', 'police'], ['familia', 'fa-MI-lya', 'famille']] },
  { root: '-ario', en: 'français -aire', words: [['aniversario', 'a-ni-bèr-SA-ryo', 'anniversaire (de mariage, d\'un événement)'], ['diccionario', 'dik-syo-NA-ryo', 'dictionnaire'], ['vocabulario', 'bo-ka-bou-LA-ryo', 'vocabulaire'], ['salario', 'sa-LA-ryo', 'salaire']] },
  { root: '-ico, -ica', en: 'français -ique', words: [['fantástico', 'fann-TASS-ti-ko', 'fantastique'], ['música', 'MOU-si-ka', 'musique'], ['público', 'POU-bli-ko', 'public'], ['médico', 'MÉ-di-ko', 'médecin ; médical']] },
  { root: '-ema, -ama', en: 'français -ème, -amme', note: 'Ils finissent en -a mais sont masculins, comme en français : el problema.', words: [['problema', 'pro-BLÉ-ma', 'problème'], ['sistema', 'siss-TÉ-ma', 'système'], ['programa', 'pro-GRA-ma', 'programme']] },
  { root: '¡Ojo!', en: 'faux amis', note: 'Ils ressemblent au français, mais veulent dire autre chose. ¡Ojo!, mot à mot œil, veut dire : attention !', words: [['constipado', 'konss-ti-PA-do', 'enrhumé (pas constipé)'], ['embarazada', 'èmm-ba-ra-SA-da', 'enceinte (pas embarrassée)'], ['largo', 'LAR-go', 'long (pas large)'], ['nombre', 'NOMM-bré', 'prénom, nom (pas nombre)'], ['subir', 'sou-BIR', 'monter (pas subir)'], ['entender', 'ènn-tènn-DÈR', 'comprendre (pas entendre)'], ['equipaje', 'é-ki-PA-khé', 'bagages (pas équipage)'], ['mancha', 'MANN-tcha', 'tache (pas manche)'], ['carta', 'KAR-ta', 'lettre (pas carte)']] },
];
