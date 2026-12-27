// New sentences for the listening drill: things the learner has never heard, built only from words they
// already know. One set per unit, unlocked when that unit's words have been learned. The sentences in a
// set are close to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Spanish, pronunciation, meaning in French]   gender marks as in course.js
window.SENTENCES = [
  { unit: 'greetings', items: [
    ['buenos días, ¿cómo estás?', 'BWÉ-noss DI-ass, ¿KO-mo èss-TASS?', 'Bonjour, comment ça va ?'],
    ['buenas noches, ¿cómo estás?', 'BWÉ-nass NO-tchèss, ¿KO-mo èss-TASS?', 'Bonsoir, comment ça va ?'],
    ['bien, ¿y tú?', 'byènn, ¿i tou?', 'Bien, et toi ?'],
    ['no, gracias', 'no, GRA-syass', 'Non, merci.'],
    ['sí, por favor', 'si, por fa-BOR', 'Oui, s\'il te plaît.'],
  ] },
  { unit: 'getting-by', items: [
    ['no hablo inglés', 'no A-blo inn-GLÈSS', 'Je ne parle pas anglais.'],
    ['¿hablas español?', '¿A-blass èss-pa-GNOL?', 'Tu parles espagnol ?'],
    ['entiendo un poco', 'ènn-TYÈNN-do ounn PO-ko', 'Je comprends un peu.'],
    ['no sé español', 'no sé èss-pa-GNOL', 'Je ne sais pas parler espagnol.'],
  ] },
  { unit: 'numbers', items: [
    ['uno, dos, tres', 'OU-no, doss, trèss', 'un, deux, trois'],
    ['cuatro, cinco, seis', 'KWA-tro, SINN-ko, séïss', 'quatre, cinq, six'],
    ['siete, ocho, nueve', 'SYÉ-té, O-tcho, NWÉ-bé', 'sept, huit, neuf'],
    ['diez, nueve, ocho', 'dyèss, NWÉ-bé, O-tcho', 'dix, neuf, huit'],
  ] },
  { unit: 'money', items: [
    ['cuesta veinte pesos', 'KWÈSS-ta BÉÏNN-té PÉ-soss', 'Ça coûte vingt pesos.'],
    ['cuesta cincuenta pesos', 'KWÈSS-ta sinn-KWÈNN-ta PÉ-soss', 'Ça coûte cinquante pesos.'],
    ['no está caro', 'no èss-TA KA-ro', 'Ce n\'est pas cher.'],
    ['está muy barato', 'èss-TA mouï ba-RA-to', 'C\'est très bon marché.'],
  ] },
  { unit: 'want-have-can', items: [
    ['quiero café', 'KYÉ-ro ka-FÉ', 'Je veux du café.'],
    ['no quiero agua', 'no KYÉ-ro A-gwa', 'Je ne veux pas d\'eau.'],
    ['¿tienes wifi?', '¿TYÉ-nèss WAÏ-faï?', 'Tu as du wifi ?'],
    ['no tengo café', 'no TÈNN-go ka-FÉ', 'Je n\'ai pas de café.'],
  ] },
  { unit: 'question-words', items: [
    ['¿dónde está?', '¿DONN-dé èss-TA?', 'Où est-ce ?'],
    ['¿quién es?', '¿kyènn èss?', 'Qui est-ce ?'],
    ['¿cuándo abre?', '¿KWANN-do A-bré?', 'Quand est-ce que ça ouvre ?'],
    ['¿qué es?', '¿ké èss?', 'Qu\'est-ce que c\'est ?'],
  ] },
  { unit: 'cafe', items: [
    ['dos cafés, por favor', 'doss ka-FÈSS, por fa-BOR', 'Deux cafés, s\'il vous plaît.'],
    ['un café sin leche', 'ounn ka-FÉ sinn LÉ-tché', 'Un café sans lait.'],
    ['un jugo para llevar', 'ounn KHOU-go PA-ra yé-BAR', 'Un jus à emporter.'],
    ['café con azúcar', 'ka-FÉ konn a-SOU-kar', 'Un café avec du sucre.'],
  ] },
  { unit: 'food', items: [
    ['tengo mucha hambre', 'TÈNN-go MOU-tcha AMM-bré', 'J\'ai très faim.'],
    ['dos tacos sin carne', 'doss TA-koss sinn KAR-né', 'Deux tacos sans viande.'],
    ['¿qué me recomiendas?', '¿ké mé rré-ko-MYÈNN-dass?', 'Qu\'est-ce que tu me conseilles ?'],
    ['no pica mucho', 'no PI-ka MOU-tcho', 'Ce n\'est pas très piquant.'],
  ] },
  { unit: 'shopping', items: [
    ['¿me lo llevo?', '¿mé lo YÉ-bo?', 'Je le prends ?'],
    ['está abierto', 'èss-TA a-BYÈR-to', 'C\'est ouvert.'],
    ['no está cerrado', 'no èss-TA sé-RRA-do', 'Ce n\'est pas fermé.'],
    ['¿tiene una bolsa?', '¿TYÉ-né OU-na BOL-sa?', 'Vous avez un sac ?'],
  ] },
  { unit: 'directions', items: [
    ['está a la izquierda', 'èss-TA a la iss-KYÈR-da', 'C\'est à gauche.'],
    ['está a la derecha', 'èss-TA a la dé-RÉ-tcha', 'C\'est à droite.'],
    ['no está lejos', 'no èss-TA LÉ-khoss', 'Ce n\'est pas loin.'],
    ['¿está cerca?', '¿èss-TA SÈR-ka?', 'C\'est près ?'],
  ] },
  { unit: 'transport', items: [
    ['dos boletos, por favor', 'doss bo-LÉ-toss, por fa-BOR', 'Deux billets, s\'il vous plaît.'],
    ['al centro, por favor', 'al SÈNN-tro, por fa-BOR', 'Au centre, s\'il vous plaît.'],
    ['¿qué camión va al aeropuerto?', '¿ké ka-MYONN ba al a-é-ro-PWÈR-to?', 'Quel bus va à l\'aéroport ?'],
    ['me bajo en el centro', 'mé BA-kho ènn èl SÈNN-tro', 'Je descends au centre.'],
  ] },
  { unit: 'about-you', items: [
    ['vivo en México', 'BI-bo ènn MÉ-khi-ko', 'J\'habite au Mexique.'],
    ['¿dónde trabajas?', '¿DONN-dé tra-BA-khass?', 'Où est-ce que tu travailles ?'],
    ['tengo veinte años', 'TÈNN-go BÉÏNN-té A-gnoss', 'J\'ai vingt ans.'],
    ['no estoy {casado|casada}', 'no èss-TOÏ {ka-SA-do|ka-SA-da}', 'Je ne suis pas {marié|mariée}.'],
  ] },
  { unit: 'family', items: [
    ['tengo un hijo', 'TÈNN-go ounn I-kho', 'J\'ai un fils.'],
    ['tengo una hija', 'TÈNN-go OU-na I-kha', 'J\'ai une fille.'],
    ['no tengo hijos', 'no TÈNN-go I-khoss', 'Je n\'ai pas d\'enfants.'],
    ['ella es mi mamá', 'É-ya èss mi ma-MA', 'Elle, c\'est ma maman.'],
  ] },
  { unit: 'free-time', items: [
    ['me gusta la música', 'mé GUSS-ta la MOU-si-ka', 'J\'aime la musique.'],
    ['no me gusta el futbol', 'no mé GUSS-ta èl FOUT-bol', 'Je n\'aime pas le foot.'],
    ['¿te gusta leer?', '¿té GUSS-ta lé-ÈR?', 'Tu aimes lire ?'],
    ['me encanta la playa', 'mé ènn-KANN-ta la PLA-ya', 'J\'adore la plage.'],
  ] },
  { unit: 'days', items: [
    ['hoy es lunes', 'oï èss LOU-nèss', 'Aujourd\'hui, c\'est lundi.'],
    ['mañana es sábado', 'ma-GNA-na èss SA-ba-do', 'Demain, c\'est samedi.'],
    ['ayer fue domingo', 'a-YÈR fwé do-MINN-go', 'Hier, c\'était dimanche.'],
    ['nos vemos el viernes', 'noss BÉ-moss èl BYÈR-nèss', 'On se voit vendredi.'],
  ] },
  { unit: 'telling-time', items: [
    ['son las dos', 'sonn lass doss', 'Il est deux heures.'],
    ['son las dos y media', 'sonn lass doss i MÉ-dya', 'Il est deux heures et demie.'],
    ['a las nueve de la noche', 'a lass NWÉ-bé dé la NO-tché', 'À neuf heures du soir.'],
    ['en diez minutos', 'ènn dyèss mi-NOU-toss', 'Dans dix minutes.'],
  ] },
  { unit: 'weather', items: [
    ['hoy hace frío', 'oï A-sé FRI-o', 'Aujourd\'hui il fait froid.'],
    ['mañana hace calor', 'ma-GNA-na A-sé ka-LOR', 'Demain il fait chaud.'],
    ['no está lloviendo', 'no èss-TA yo-BYÈNN-do', 'Il ne pleut pas.'],
    ['hoy hace sol', 'oï A-sé sol', 'Aujourd\'hui il y a du soleil.'],
  ] },
  { unit: 'feelings', items: [
    ['estoy muy {cansado|cansada}', 'èss-TOÏ mouï {kann-SA-do|kann-SA-da}', 'Je suis très {fatigué|fatiguée}.'],
    ['no estoy triste', 'no èss-TOÏ TRISS-té', 'Je ne suis pas triste.'],
    ['¿estás {>contento|contenta}?', '¿èss-TASS {>konn-TÈNN-to|konn-TÈNN-ta}?', 'Tu es {>content|contente} ?'],
    ['estoy muy bien', 'èss-TOÏ mouï byènn', 'Je vais très bien.'],
  ] },
  { unit: 'health', items: [
    ['me duele mucho la cabeza', 'mé DWÉ-lé MOU-tcho la ka-BÉ-sa', 'J\'ai très mal à la tête.'],
    ['no me siento bien', 'no mé SYÈNN-to byènn', 'Je ne me sens pas bien.'],
    ['¿dónde está el doctor?', '¿DONN-dé èss-TA èl dok-TOR?', 'Où est le médecin ?'],
    ['necesito una farmacia', 'né-sé-SI-to OU-na far-MA-sya', 'J\'ai besoin d\'une pharmacie.'],
  ] },
  { unit: 'past-1', items: [
    ['ayer comí tacos', 'a-YÈR ko-MI TA-koss', 'Hier j\'ai mangé des tacos.'],
    ['fui al centro', 'fwi al SÈNN-tro', 'Je suis {allé|allée} au centre.'],
    ['compré un café', 'komm-PRÉ ounn ka-FÉ', 'J\'ai acheté un café.'],
    ['no dormí bien', 'no dor-MI byènn', 'Je n\'ai pas bien dormi.'],
  ] },
  { unit: 'future-1', items: [
    ['voy a comer tacos', 'boï a ko-MÈR TA-koss', 'Je vais manger des tacos.'],
    ['mañana voy al centro', 'ma-GNA-na boï al SÈNN-tro', 'Demain je vais au centre.'],
    ['vamos a ir a la playa', 'BA-moss a ir a la PLA-ya', 'Nous allons aller à la plage.'],
    ['el lunes voy a trabajar', 'èl LOU-nèss boï a tra-ba-KHAR', 'Lundi je vais travailler.'],
  ] },
];
