// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [espagnol, pronunciation guide, meaning]
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Des panneaux en ville", kind: "Des panneaux", lines: [
    ["abierto", "a-BYÈR-to", "Ouvert"],
    ["cerrado hoy", "sé-RRA-do oï", "Fermé aujourd'hui"],
    ["salida", "sa-LI-da", "Sortie"],
    ["baño", "BA-gno", "Toilettes"],
    ["farmacia", "far-MA-sya", "Pharmacie"],
  ], questions: [
    ["Quel panneau indique par où sortir ?", 2, 0, 4],
    ["Tu as mal à la tête. Quel panneau cherches-tu ?", 4, 3, 2],
    ["Lequel te dit de revenir demain ?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Ana se présente", kind: "Une présentation", lines: [
    ["¡hola! me llamo Ana.", "¡O-la! mé YA-mo A-na.", "Bonjour ! Je m'appelle Ana."],
    ["vivo en Guadalajara.", "BI-bo ènn gwa-da-la-KHA-ra.", "J'habite à Guadalajara."],
    ["tengo treinta años y soy maestra.", "TÈNN-go TRÉÏNN-ta A-gnoss i soï ma-ÈSS-tra.", "J'ai trente ans et je suis professeure."],
    ["estoy casada y tengo dos hijos.", "èss-TOÏ ka-SA-da i TÈNN-go doss I-khoss.", "Je suis mariée et j'ai deux enfants."],
    ["me gusta la música.", "mé GUSS-ta la MOU-si-ka.", "J'aime la musique."],
  ], questions: [
    ["Quel âge a Ana ?", "Trente ans", "Vingt ans", "Cinquante ans"],
    ["Quel est son métier ?", "Elle est professeure", "Elle est médecin", "Elle est étudiante"],
    ["Combien d'enfants a-t-elle ?", "Deux", "Un", "Trois"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "Un ami en retard", kind: "Un message", lines: [
    ["¡hola! perdón, llego tarde.", "¡O-la! pèr-DONN, YÉ-go TAR-dé.", "Salut ! Désolé, je suis en retard."],
    ["está lloviendo mucho.", "èss-TA yo-BYÈNN-do MOU-tcho.", "Il pleut beaucoup."],
    ["estoy en el camión.", "èss-TOÏ ènn èl ka-MYONN.", "Je suis dans le bus."],
    ["llego al café en diez minutos.", "YÉ-go al ka-FÉ ènn dyèss mi-NOU-toss.", "Je serai au café dans dix minutes."],
    ["¡tengo mucha hambre! ¡hasta luego!", "¡TÈNN-go MOU-tcha AMM-bré! ¡ASS-ta LWÉ-go!", "J'ai très faim ! À bientôt !"],
  ], questions: [
    ["Quel temps fait-il ?", "Il pleut", "Il fait soleil", "Il neige"],
    ["Comment vient ton ami ?", "En bus", "En train", "À pied"],
    ["Où vous retrouvez-vous ?", "Au café", "À la gare", "À l'hôtel"],
  ] },
  { key: "shopping-list", level: "A1", after: "shopping", voice: "female", title: "La liste de courses", kind: "Un mot", lines: [
    ["por favor, ve al mercado.", "por fa-BOR, bé al mèr-KA-do.", "S'il te plaît, va au marché."],
    ["necesitamos pan, leche y huevos.", "né-sé-si-TA-moss pann, LÉ-tché i WÉ-boss.", "Il nous faut du pain, du lait et des œufs."],
    ["y un kilo de jitomates.", "i ounn KI-lo dé khi-to-MA-tèss.", "Et un kilo de tomates."],
    ["no compres pescado: está muy caro.", "no KOMM-prèss pèss-KA-do: èss-TA mouï KA-ro.", "N'achète pas de poisson : c'est trop cher."],
    ["¡gracias! nos vemos en la noche.", "¡GRA-syass! noss BÉ-moss ènn la NO-tché.", "Merci ! À ce soir."],
  ], questions: [
    ["Combien de tomates faut-il acheter ?", "Un kilo", "Un demi-kilo", "Deux kilos"],
    ["Qu'est-ce qu'il ne faut pas acheter ?", "Du poisson", "Des œufs", "Du pain"],
    ["Quand allez-vous vous voir ?", "Ce soir", "Demain", "Dimanche"],
  ] },
  { key: "trip-message", level: "A2", after: "past-1", voice: "female", title: "Un message de Oaxaca", kind: "Un message", lines: [
    ["¡hola! ahora estoy en Oaxaca.", "¡O-la! a-O-ra èss-TOÏ ènn wa-KHA-ka.", "Salut ! Je suis à Oaxaca maintenant."],
    ["es mi primera vez aquí, y está muy bonito.", "èss mi pri-MÉ-ra bèss a-KI, i èss-TA mouï bo-NI-to.", "C'est ma première fois ici, et c'est très beau."],
    ["ayer fui al museo.", "a-YÈR fwi al mou-SÉ-o.", "Hier, je suis allée au musée."],
    ["la comida está muy buena y es barata.", "la ko-MI-da èss-TA mouï BWÉ-na i èss ba-RA-ta.", "La nourriture est très bonne, et c'est bon marché."],
    ["mañana va a llover, entonces me quedo en el hotel.", "ma-GNA-na ba a yo-BÈR, ènn-TONN-sèss mé KÉ-do ènn èl o-TÈL.", "Demain il va pleuvoir, alors je reste à l'hôtel."],
    ["¡te extraño!", "¡té èkss-TRA-gno!", "Tu me manques !"],
  ], questions: [
    ["Qu'a fait ton amie hier ?", "Elle est allée au musée", "Elle est allée au marché", "Elle est allée à la plage"],
    ["Comment est la nourriture ?", "Bonne et pas chère", "Bonne mais chère", "Pas très bonne"],
    ["Pourquoi rester à l'hôtel demain ?", "Il va pleuvoir", "Il va faire trop chaud", "Le musée est fermé"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "Un message de Mamie", kind: "Un message", lines: [
    ["¡hola, mi amor! ¿cómo estás hoy?", "¡O-la, mi a-MOR! ¿KO-mo èss-TASS oï?", "Bonjour, mon trésor ! Comment vas-tu aujourd'hui ?"],
    ["tu mamá dice que tienes fiebre.", "tou ma-MA DI-sé ké TYÉ-nèss FYÉ-bré.", "Ta maman dit que tu as de la fièvre."],
    ["toma té y duerme mucho.", "TO-ma té i DWÈR-mé MOU-tcho.", "Bois du thé et dors beaucoup."],
    ["no vayas al trabajo mañana.", "no BA-yass al tra-BA-kho ma-GNA-na.", "Ne va pas au travail demain."],
    ["oro por ti todos los días.", "O-ro por ti TO-doss loss DI-ass.", "Je prie pour toi tous les jours."],
    ["¡que te mejores! ¡Dios te bendiga!", "¡ké té mé-KHO-rèss! ¡dyoss té bènn-DI-ga!", "Guéris vite. Que Dieu te bénisse !"],
  ], questions: [
    ["Que dit Maman ?", "Tu as de la fièvre", "Tu as mal à la tête", "Tu es en retard"],
    ["Que faut-il boire ?", "Du thé", "Du café", "Du lait"],
    ["Que ne faut-il pas faire demain ?", "Aller au travail", "Dormir beaucoup", "Boire du thé"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "Le portefeuille perdu", kind: "Une histoire", lines: [
    ["un día, Lupita fue al mercado.", "ounn DI-a, lou-PI-ta fwé al mèr-KA-do.", "Un jour, Lupita est allée au marché."],
    ["de repente dijo: \"¿dónde está mi cartera?\"", "dé rré-PÈNN-té DI-kho: \"¿DONN-dé èss-TA mi kar-TÉ-ra?\"", "Soudain, elle a dit : « Où est mon portefeuille ? »"],
    ["estaba muy preocupada.", "èss-TA-ba mouï pré-o-kou-PA-da.", "Elle était très inquiète."],
    ["un señor dijo: \"¿es su cartera?\"", "ounn sé-GNOR DI-kho: \"¿èss sou kar-TÉ-ra?\"", "Un homme a dit : « C'est votre portefeuille ? »"],
    ["\"¡sí! ¡gracias!\", dijo Lupita.", "\"¡si! ¡GRA-syass!\", DI-kho lou-PI-ta.", "« Oui ! Merci ! » a dit Lupita."],
    ["al final estaba contenta. \"¡gracias a Dios!\"", "al fi-NAL èss-TA-ba konn-TÈNN-ta. \"¡GRA-syass a dyoss!\"", "À la fin, elle était contente. « Dieu merci ! »"],
  ], questions: [
    ["Où est allée Lupita ?", "Au marché", "À la banque", "À l'hôtel"],
    ["Que manquait-il ?", "Son portefeuille", "Son téléphone", "Sa clé"],
    ["Qui l'avait ?", "Un homme", "Une amie", "Son mari"],
  ] },
];
