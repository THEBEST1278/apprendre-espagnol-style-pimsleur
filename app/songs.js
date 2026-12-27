// Songs whose words are free to use: traditional Mexican and Latin American songs, and a Bible verse from the
// Reina-Valera of 1909.
//   sections: lines of th (Spanish), rom (pronunciation guide), en (meaning in French), gloss: [meaning, Spanish]
//             pairs in the order of the meaning, so it lights up word by word
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: 'pollitos', title: 'los pollitos dicen', titleEn: 'Les petits poussins',
    artist: 'Traditionnel · une chanson pour enfants',
    source: yt('Los pollitos dicen canción'), sourceLabel: 'L\'écouter sur YouTube', video: '',
    about: 'Les poussins disent piou, piou, piou : la première chanson de beaucoup d\'enfants mexicains. La plus facile pour commencer.',
    sections: [
      { name: 'Chanson', lines: [
        { th: 'los pollitos dicen pío, pío, pío', rom: 'loss po-YI-toss DI-sènn PI-o, PI-o, PI-o', en: 'Les petits poussins disent piou, piou, piou', gloss: [['Les', 'los'], ['petits poussins', 'pollitos'], ['disent', 'dicen'], ['piou', 'pío']] },
        { th: 'cuando tienen hambre, cuando tienen frío', rom: 'KWANN-do TYÉ-nènn AMM-bré, KWANN-do TYÉ-nènn FRI-o', en: 'quand ils ont faim, quand ils ont froid', gloss: [['quand', 'cuando'], ['ont', 'tienen'], ['faim', 'hambre'], ['froid', 'frío']] },
        { th: 'la gallina busca el maíz y el trigo', rom: 'la ga-YI-na BOUSS-ka èl ma-ISS i èl TRI-go', en: 'La poule cherche le maïs et le blé', gloss: [['La', 'la'], ['poule', 'gallina'], ['cherche', 'busca'], ['le maïs', 'maíz'], ['et', 'y'], ['le blé', 'trigo']] },
        { th: 'les da la comida y les presta abrigo', rom: 'lèss da la ko-MI-da i lèss PRÈSS-ta a-BRI-go', en: 'elle leur donne à manger et les tient au chaud', gloss: [['leur', 'les'], ['donne', 'da'], ['à manger', 'comida'], ['et', 'y'], ['les tient au chaud', ['presta', 'abrigo']]] },
      ] },
    ],
    words: [
      { id: 'song-pollitos', en: 'poussins', th: 'pollitos', rom: 'po-YI-toss' },
      { id: 'song-dicen', en: 'ils disent', th: 'dicen', rom: 'DI-sènn' },
      { id: 'song-gallina', en: 'poule', th: 'gallina', rom: 'ga-YI-na' },
      { id: 'song-busca', en: 'cherche', th: 'busca', rom: 'BOUSS-ka' },
      { id: 'song-maiz', en: 'maïs', th: 'maíz', rom: 'ma-ISS' },
      { id: 'song-comida', en: 'nourriture ; le grand repas de l\'après-midi', th: 'comida', rom: 'ko-MI-da' },
      { id: 'song-abrigo', en: 'abri, chaleur ; un manteau', th: 'abrigo', rom: 'a-BRI-go' },
    ],
  },
  {
    id: 'naranja-dulce', title: 'naranja dulce', titleEn: 'Orange douce',
    artist: 'Traditionnel · une ronde',
    source: yt('Naranja dulce limón partido canción'), sourceLabel: 'L\'écouter sur YouTube', video: '',
    about: 'Orange douce, citron coupé : les enfants la chantent en ronde, et celui du milieu choisit quelqu\'un à serrer dans ses bras.',
    sections: [
      { name: 'Chanson', lines: [
        { th: 'naranja dulce, limón partido', rom: 'na-RANN-kha DOUL-sé, li-MONN par-TI-do', en: 'Orange douce, citron coupé', gloss: [['Orange', 'naranja'], ['douce', 'dulce'], ['citron', 'limón'], ['coupé', 'partido']] },
        { th: 'dame un abrazo que yo te pido', rom: 'DA-mé ounn a-BRA-so ké yo té PI-do', en: 'donne-moi une étreinte, je te le demande', gloss: [['donne-moi', 'dame'], ['une étreinte', 'abrazo'], ['je', 'yo'], ['te', 'te'], ['le demande', 'pido']] },
        { th: 'si fueran falsos mis juramentos', rom: 'si FWÉ-rann FAL-soss miss khou-ra-MÈNN-toss', en: 'si mes serments étaient faux', gloss: [['si', 'si'], ['mes', 'mis'], ['serments', 'juramentos'], ['étaient', 'fueran'], ['faux', 'falsos']] },
        { th: 'en poco tiempo se olvidarán', rom: 'ènn PO-ko TYÈMM-po sé ol-bi-da-RANN', en: 'en peu de temps ils seraient oubliés', gloss: [['en', 'en'], ['peu', 'poco'], ['de temps', 'tiempo'], ['ils seraient oubliés', ['se', 'olvidarán']]] },
      ] },
    ],
    words: [
      { id: 'song-naranja', en: 'orange (le fruit)', th: 'naranja', rom: 'na-RANN-kha' },
      { id: 'song-dulce', en: 'doux, sucré ; un bonbon', th: 'dulce', rom: 'DOUL-sé' },
      { id: 'song-limon', en: 'citron vert, citron', th: 'limón', rom: 'li-MONN', note: [{ en: 'Au Mexique, un limón est le petit citron vert.' }] },
      { id: 'song-dame', en: 'donne-moi', th: 'dame', rom: 'DA-mé' },
      { id: 'song-abrazo', en: 'une étreinte, un câlin', th: 'abrazo', rom: 'a-BRA-so' },
      { id: 'song-pido', en: 'je demande', th: 'pido', rom: 'PI-do' },
    ],
  },
  {
    id: 'arroz-con-leche', title: 'arroz con leche', titleEn: 'Riz au lait',
    artist: 'Traditionnel · une ronde',
    source: yt('Arroz con leche me quiero casar canción'), sourceLabel: 'L\'écouter sur YouTube', video: '',
    about: 'Riz au lait, je veux me marier : une vieille chanson d\'Espagne, chantée en ronde dans tout le Mexique.',
    sections: [
      { name: 'Chanson', lines: [
        { th: 'arroz con leche, me quiero casar', rom: 'a-RROSS konn LÉ-tché, mé KYÉ-ro ka-SAR', en: 'Riz au lait, je veux me marier', gloss: [['Riz au lait', ['arroz', 'leche']], ['je veux', 'quiero'], ['me marier', ['me', 'casar']]] },
        { th: 'con una mexicana de la capital', rom: 'konn OU-na mé-khi-KA-na dé la ka-pi-TAL', en: 'avec une Mexicaine de la capitale', gloss: [['avec', 'con'], ['une', 'una'], ['Mexicaine', 'mexicana'], ['de', 'de'], ['la capitale', 'capital']] },
        { th: 'que sepa coser, que sepa bordar', rom: 'ké SÉ-pa ko-SÈR, ké SÉ-pa bor-DAR', en: 'qui sache coudre, qui sache broder', gloss: [['qui', 'que'], ['sache', 'sepa'], ['coudre', 'coser'], ['broder', 'bordar']] },
        { th: 'que ponga la mesa en su santo lugar', rom: 'ké PONN-ga la MÉ-sa ènn sou SANN-to lou-GAR', en: 'qui mette la table à sa juste place', gloss: [['qui', 'que'], ['mette', 'ponga'], ['la table', 'mesa'], ['à', 'en'], ['sa', 'su'], ['juste', 'santo'], ['place', 'lugar']] },
      ] },
    ],
    words: [
      { id: 'song-arroz', en: 'riz', th: 'arroz', rom: 'a-RROSS' },
      { id: 'song-leche', en: 'lait', th: 'leche', rom: 'LÉ-tché' },
      { id: 'song-casar', en: 'marier (casarse : se marier)', th: 'casar', rom: 'ka-SAR' },
      { id: 'song-sepa', en: 'sache (dans un souhait)', th: 'sepa', rom: 'SÉ-pa' },
      { id: 'song-coser', en: 'coudre', th: 'coser', rom: 'ko-SÈR' },
      { id: 'song-lugar', en: 'lieu, place', th: 'lugar', rom: 'lou-GAR' },
    ],
  },
  {
    id: 'mananitas', title: 'las mañanitas', titleEn: 'Les chansons du matin',
    artist: 'Traditionnel · la chanson d\'anniversaire mexicaine',
    source: yt('Las mañanitas tradicional'), sourceLabel: 'L\'écouter sur YouTube', video: '',
    about: 'On la chante tôt le matin aux anniversaires et aux fêtes des saints, souvent avec des mariachis sous la fenêtre. Tous les Mexicains la connaissent.',
    sections: [
      { name: 'Couplet 1', lines: [
        { th: 'estas son las mañanitas', rom: 'ÈSS-tass sonn lass ma-gna-NI-tass', en: 'Voici les chansons du matin', gloss: [['Voici', 'estas'], ['les', 'las'], ['chansons du matin', 'mañanitas']] },
        { th: 'que cantaba el rey David', rom: 'ké kann-TA-ba èl rréï da-BID', en: 'que chantait le roi David', gloss: [['que', 'que'], ['chantait', 'cantaba'], ['le roi', 'rey'], ['David', 'David']] },
        { th: 'hoy por ser día de tu santo', rom: 'oï por sèr DI-a dé tou SANN-to', en: 'aujourd\'hui, parce que c\'est le jour de ta fête', gloss: [['aujourd\'hui', 'hoy'], ['parce que c\'est', ['por', 'ser']], ['le jour', 'día'], ['de', 'de'], ['ta', 'tu'], ['fête', 'santo']] },
        { th: 'te las cantamos a ti', rom: 'té lass kann-TA-moss a ti', en: 'nous te les chantons', gloss: [['nous', 'te'], ['te', 'ti'], ['les', 'las'], ['chantons', 'cantamos']] },
      ] },
      { name: 'Couplet 2', lines: [
        { th: 'despierta, mi bien, despierta', rom: 'dèss-PYÈR-ta, mi byènn, dèss-PYÈR-ta', en: 'Réveille-toi, mon trésor, réveille-toi', gloss: [['Réveille-toi', 'despierta'], ['mon', 'mi'], ['trésor', 'bien']] },
        { th: 'mira que ya amaneció', rom: 'MI-ra ké ya a-ma-né-SYO', en: 'regarde, le jour s\'est levé déjà', gloss: [['regarde', 'mira'], ['le jour s\'est levé', 'amaneció'], ['déjà', 'ya']] },
        { th: 'ya los pajarillos cantan', rom: 'ya loss pa-kha-RI-yoss KANN-tann', en: 'déjà les petits oiseaux chantent', gloss: [['déjà', 'ya'], ['les', 'los'], ['petits oiseaux', 'pajarillos'], ['chantent', 'cantan']] },
        { th: 'la luna ya se metió', rom: 'la LOU-na ya sé mé-TYO', en: 'la lune s\'est déjà couchée', gloss: [['la', 'la'], ['lune', 'luna'], ['s\'est', 'se'], ['déjà', 'ya'], ['couchée', 'metió']] },
      ] },
    ],
    words: [
      { id: 'song-mananitas', en: 'chansons du matin (pour un anniversaire)', th: 'mañanitas', rom: 'ma-gna-NI-tass' },
      { id: 'song-cantaba', en: 'chantait', th: 'cantaba', rom: 'kann-TA-ba' },
      { id: 'song-rey', en: 'roi', th: 'rey', rom: 'rréï' },
      { id: 'song-santo', en: 'saint ; fête du saint', th: 'santo', rom: 'SANN-to' },
      { id: 'song-despierta', en: 'réveille-toi !', th: 'despierta', rom: 'dèss-PYÈR-ta' },
      { id: 'song-amanecio', en: 'le jour s\'est levé', th: 'amaneció', rom: 'a-ma-né-SYO' },
      { id: 'song-pajarillos', en: 'petits oiseaux', th: 'pajarillos', rom: 'pa-kha-RI-yoss' },
      { id: 'song-luna', en: 'lune', th: 'luna', rom: 'LOU-na' },
    ],
  },
  {
    id: 'de-colores', title: 'de colores', titleEn: 'En couleurs',
    artist: 'Traditionnel',
    source: yt('De colores canción tradicional'), sourceLabel: 'L\'écouter sur YouTube', video: '',
    about: 'En couleurs : les champs, les oiseaux et l\'arc-en-ciel, et les grands amours de mille couleurs. On la chante dans les retraites, les écoles et les fêtes de famille.',
    sections: [
      { name: 'Chanson', lines: [
        { th: 'de colores, de colores se visten los campos en la primavera', rom: 'dé ko-LO-rèss, dé ko-LO-rèss sé BISS-tènn loss KAMM-poss ènn la pri-ma-BÉ-ra', en: 'En couleurs, en couleurs s\'habillent les champs au printemps', gloss: [['En', 'de'], ['couleurs', 'colores'], ['s\'habillent', ['se', 'visten']], ['les champs', 'campos'], ['au', 'en'], ['printemps', 'primavera']] },
        { th: 'de colores, de colores son los pajaritos que vienen de afuera', rom: 'dé ko-LO-rèss, dé ko-LO-rèss sonn loss pa-kha-RI-toss ké BYÉ-nènn dé a-FWÉ-ra', en: 'en couleurs, en couleurs sont les petits oiseaux qui viennent de loin', gloss: [['en', 'de'], ['couleurs', 'colores'], ['sont', 'son'], ['les petits oiseaux', 'pajaritos'], ['qui', 'que'], ['viennent', 'vienen'], ['de loin', 'afuera']] },
        { th: 'de colores, de colores es el arco iris que vemos lucir', rom: 'dé ko-LO-rèss, dé ko-LO-rèss èss èl AR-ko I-riss ké BÉ-moss lou-SIR', en: 'en couleurs, en couleurs est l\'arc-en-ciel que nous voyons briller', gloss: [['en', 'de'], ['couleurs', 'colores'], ['est', 'es'], ['l\'arc-en-ciel', ['arco', 'iris']], ['que', 'que'], ['nous voyons', 'vemos'], ['briller', 'lucir']] },
        { th: 'y por eso los grandes amores de muchos colores me gustan a mí', rom: 'i por É-so loss GRANN-dèss a-MO-rèss dé MOU-tchoss ko-LO-rèss mé GUSS-tann a mi', en: 'et c\'est pourquoi j\'aime les grands amours aux mille couleurs', gloss: [['et', 'y'], ['c\'est pourquoi', ['por', 'eso']], ['j\'aime', ['gustan', 'mí']], ['les grands', 'grandes'], ['amours', 'amores'], ['aux mille', 'muchos'], ['couleurs', 'colores']] },
      ] },
    ],
    words: [
      { id: 'song-colores', en: 'couleurs', th: 'colores', rom: 'ko-LO-rèss' },
      { id: 'song-visten', en: 'ils habillent', th: 'visten', rom: 'BISS-tènn' },
      { id: 'song-campos', en: 'champs, la campagne', th: 'campos', rom: 'KAMM-poss' },
      { id: 'song-primavera', en: 'printemps', th: 'primavera', rom: 'pri-ma-BÉ-ra' },
      { id: 'song-pajaritos', en: 'petits oiseaux', th: 'pajaritos', rom: 'pa-kha-RI-toss' },
      { id: 'song-arco-iris', en: 'arc-en-ciel', th: 'arco iris', rom: 'AR-ko I-riss' },
      { id: 'song-amores', en: 'amours', th: 'amores', rom: 'a-MO-rèss' },
    ],
  },
  {
    id: 'mi-pastor', title: 'Jehová es mi pastor', titleEn: 'L\'Éternel est mon berger',
    artist: 'Psaume 23:1 · plusieurs mélodies',
    source: yt('Jehová es mi pastor nada me faltará alabanza'), sourceLabel: 'L\'écouter sur YouTube', video: '',
    about: 'Psaume 23:1 : l\'Éternel est mon berger, je ne manquerai de rien, dans les mots de la Bible Reina-Valera. On le chante dans les églises de tout le Mexique.',
    sections: [
      { name: 'Chanson', lines: [
        { th: 'Jehová es mi pastor', rom: 'khé-o-BA èss mi pass-TOR', en: 'L\'Éternel est mon berger', gloss: [['L\'Éternel', 'Jehová'], ['est', 'es'], ['mon', 'mi'], ['berger', 'pastor']] },
        { th: 'nada me faltará', rom: 'NA-da mé fal-ta-RA', en: 'je ne manquerai de rien', gloss: [['je', 'me'], ['ne manquerai', 'faltará'], ['de rien', 'nada']] },
      ] },
    ],
    words: [
      { id: 'song-jehova', en: 'l\'Éternel (Jéhovah, le nom de Dieu dans la Bible Reina-Valera)', th: 'Jehová', rom: 'khé-o-BA' },
      { id: 'song-pastor', en: 'berger ; pasteur', th: 'pastor', rom: 'pass-TOR' },
      { id: 'song-faltara', en: 'manquera', th: 'faltará', rom: 'fal-ta-RA' },
    ],
  },
];

// Each song's words become a unit in Words (the key ones first), with spaced review like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Chanson · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
