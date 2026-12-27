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
  // ----- B1 -----
  { key: "grandma-story", level: "B1", after: "used-to", voice: "female", title: "Quand j'étais petite", kind: "Un souvenir", lines: [
    ["cuando era niña, vivía en un pueblo muy chico.", "KWANN-do É-ra NI-gna, bi-BI-a ènn ounn PWÉ-blo mouï TCHI-ko.", "Quand j'étais petite, je vivais dans un tout petit village."],
    ["no había luz, y en la noche mi papá nos contaba historias.", "no a-BI-a louss, i ènn la NO-tché mi pa-PA noss konn-TA-ba iss-TO-ryass.", "Il n'y avait pas d'électricité, et le soir mon père nous racontait des histoires."],
    ["mis hermanos y yo caminábamos una hora para llegar a la escuela.", "miss èr-MA-noss i yo ka-mi-NA-ba-moss OU-na O-ra PA-ra yé-GAR a la èss-KWÉ-la.", "Mes frères et moi marchions une heure pour arriver à l'école."],
    ["un día empezó a llover y el río creció mucho.", "ounn DI-a èmm-pé-SO a yo-BÈR i èl RRI-o kré-SYO MOU-tcho.", "Un jour, il s'est mis à pleuvoir et la rivière a beaucoup monté."],
    ["no podíamos regresar, y un señor nos llevó en su caballo.", "no po-DI-a-moss rré-gré-SAR, i ounn sé-GNOR noss yé-BO ènn sou ka-BA-yo.", "Nous ne pouvions pas rentrer, et un homme nous a emmenés sur son cheval."],
    ["hoy hay un puente, pero todavía me acuerdo de ese caballo.", "oï aï ounn PWÈNN-té, PÉ-ro to-da-BI-a mé a-KWÈR-do dé É-sé ka-BA-yo.", "Aujourd'hui il y a un pont, mais je me souviens encore de ce cheval."],
  ], questions: [
    ["Comment les enfants allaient-ils à l'école ?", "À pied", "En bus", "À cheval"],
    ["Pourquoi ne pouvaient-ils pas rentrer ?", "La rivière avait monté", "Il faisait nuit", "Le pont était cassé"],
    ["Qu'y a-t-il aujourd'hui qu'il n'y avait pas avant ?", "Un pont", "Une école", "Une rivière"],
  ] },
  { key: "apartment-ad", level: "B1", after: "renting", voice: "male", title: "Appartement à louer", kind: "Une annonce", lines: [
    ["se renta departamento en el centro, cerca del metro.", "sé RRÈNN-ta dé-par-ta-MÈNN-to ènn èl SÈNN-tro, SÈR-ka dèl MÉ-tro.", "Appartement à louer dans le centre, près du métro."],
    ["dos recámaras, un baño y cocina con estufa y refri.", "doss rré-KA-ma-rass, ounn BA-gno i ko-SI-na konn èss-TOU-fa i RRÉ-fri.", "Deux chambres, une salle de bains et une cuisine avec cuisinière et frigo."],
    ["renta: ocho mil pesos al mes, más un mes de depósito.", "RRÈNN-ta: O-tcho mil PÉ-soss al mèss, mass ounn mèss dé dé-PO-si-to.", "Loyer : huit mille pesos par mois, plus un mois de caution."],
    ["el agua está incluida; la luz y el internet, no.", "èl A-gwa èss-TA inn-KLWI-da; la louss i èl inn-tèr-NÈT, no.", "L'eau est comprise ; l'électricité et internet, non."],
    ["no se aceptan mascotas.", "no sé a-SÈP-tann mass-KO-tass.", "Les animaux ne sont pas acceptés."],
    ["para verlo, llame después de las seis de la tarde.", "PA-ra BÈR-lo, YA-mé dèss-PWÈSS dé lass séïss dé la TAR-dé.", "Pour le visiter, appelez après six heures du soir."],
  ], questions: [
    ["Tu as un chien. Tu peux le louer ?", "Non, les animaux ne sont pas acceptés", "Oui", "Seulement avec plus de caution"],
    ["Qu'est-ce que tu paies en plus ?", "L'électricité et internet", "L'eau", "Rien"],
    ["Quand faut-il appeler ?", "Après six heures du soir", "Avant six heures", "Le matin"],
  ] },
  { key: "complaint-mail", level: "B1", after: "complaints", voice: "female", title: "Un e-mail à un magasin", kind: "Un e-mail", lines: [
    ["buenos días. hace dos semanas compré una lámpara en su tienda.", "BWÉ-noss DI-ass. A-sé doss sé-MA-nass komm-PRÉ OU-na LAMM-pa-ra ènn sou TYÈNN-da.", "Bonjour. Il y a deux semaines, j'ai acheté une lampe dans votre magasin."],
    ["me dijeron que llegaba en tres días, pero llegó ayer.", "mé di-KHÉ-ronn ké yé-GA-ba ènn trèss DI-ass, PÉ-ro yé-GO a-YÈR.", "On m'a dit qu'elle arriverait en trois jours, mais elle est arrivée hier."],
    ["además, llegó rota y no es del color que pedí.", "a-dé-MASS, yé-GO RRO-ta i no èss dèl ko-LOR ké pé-DI.", "En plus, elle est arrivée cassée et ce n'est pas la couleur que j'ai commandée."],
    ["llamé dos veces, pero nadie me ayudó.", "ya-MÉ doss BÉ-sèss, PÉ-ro NA-dyé mé a-you-DO.", "J'ai appelé deux fois, mais personne ne m'a aidée."],
    ["quisiera que me la cambiaran o que me devolvieran mi dinero.", "ki-SYÉ-ra ké mé la kamm-BYA-rann o ké mé dé-bol-BYÉ-rann mi di-NÉ-ro.", "Je voudrais que vous me l'échangiez ou que vous me remboursiez."],
    ["gracias por su ayuda. Ana Torres", "GRA-syass por sou a-YOU-da. A-na TO-rrèss", "Merci de votre aide. Ana Torres"],
  ], questions: [
    ["Qu'est-ce qu'Ana a acheté ?", "Une lampe", "Une table", "Un téléphone"],
    ["Combien de problèmes a la lampe elle-même ?", "Deux : elle est cassée et la couleur n'est pas la bonne", "Un : elle est cassée", "Aucun : elle est juste arrivée en retard"],
    ["Que veut-elle ?", "Une nouvelle ou son argent", "Une réduction", "Un appel"],
  ] },
  { key: "lost-wallet", level: "B1", after: "he-said", voice: "male", title: "Le portefeuille", kind: "Une histoire", lines: [
    ["Mateo iba en el camión cuando vio una cartera en el piso.", "ma-TÉ-o I-ba ènn èl ka-MYONN KWANN-do byo OU-na kar-TÉ-ra ènn èl PI-so.", "Mateo était dans le bus quand il a vu un portefeuille par terre."],
    ["adentro había mucho dinero y la foto de una familia.", "a-DÈNN-tro a-BI-a MOU-tcho di-NÉ-ro i la FO-to dé OU-na fa-MI-lya.", "Dedans, il y avait beaucoup d'argent et la photo d'une famille."],
    ["un amigo le dijo: si yo fuera tú, no diría nada.", "ounn a-MI-go lé DI-kho: si yo FWÉ-ra tou, no di-RI-a NA-da.", "Un ami lui a dit : si j'étais toi, je ne dirais rien."],
    ["pero Mateo buscó la dirección y fue a la casa esa misma noche.", "PÉ-ro ma-TÉ-o bouss-KO la di-rèk-SYONN i fwé a la KA-sa É-sa MISS-ma NO-tché.", "Mais Mateo a cherché l'adresse et est allé à la maison le soir même."],
    ["abrió una señora. cuando vio la cartera, empezó a llorar.", "a-BRYO OU-na sé-GNO-ra. KWANN-do byo la kar-TÉ-ra, èmm-pé-SO a yo-RAR.", "Une dame a ouvert. En voyant le portefeuille, elle s'est mise à pleurer."],
    ["le contó que era el dinero para la operación de su hijo.", "lé konn-TO ké É-ra èl di-NÉ-ro PA-ra la o-pé-ra-SYONN dé sou I-kho.", "Elle lui a raconté que c'était l'argent pour l'opération de son fils."],
    ["le preguntó cómo le podía pagar. él dijo: con un café.", "lé pré-gounn-TO KO-mo lé po-DI-a pa-GAR. èl DI-kho: konn ounn ka-FÉ.", "Elle lui a demandé comment elle pouvait le remercier. Il a dit : avec un café."],
  ], questions: [
    ["Où Mateo a-t-il trouvé le portefeuille ?", "Dans un bus", "Dans un café", "Chez la dame"],
    ["Que devait-il faire, selon son ami ?", "Ne rien dire", "Aller à la police", "Chercher l'adresse"],
    ["À quoi servait l'argent ?", "À l'opération d'un fils", "À un voyage", "Au loyer"],
    ["Qu'est-ce que Mateo a demandé ?", "Un café", "De l'argent", "Rien"],
  ] },
  { key: "prayer-letter", level: "B1", after: "sharing-faith", voice: "female", title: "Des nouvelles d'une amie", kind: "Une lettre", lines: [
    ["querida Sara: espero que tú y tu familia estén bien.", "ké-RI-da SA-ra: èss-PÉ-ro ké tou i tou fa-MI-lya èss-TÈNN byènn.", "Chère Sara, j'espère que toi et ta famille allez bien."],
    ["te cuento que mi mamá ya salió del hospital, gracias a Dios.", "té KWÈNN-to ké mi ma-MA ya sa-LYO dèl oss-pi-TAL, GRA-syass a dyoss.", "Je voulais te raconter que ma mère est sortie de l'hôpital, Dieu merci."],
    ["cuando estaba enferma, yo tenía mucho miedo y no podía dormir.", "KWANN-do èss-TA-ba ènn-FÈR-ma, yo té-NI-a MOU-tcho MYÉ-do i no po-DI-a dor-MIR.", "Quand elle était malade, j'avais très peur et je ne pouvais pas dormir."],
    ["una noche leí un versículo: no tengas miedo, porque yo estoy contigo.", "OU-na NO-tché lé-I ounn bèr-SI-kou-lo: no TÈNN-gass MYÉ-do, POR-ké yo èss-TOÏ konn-TI-go.", "Une nuit, j'ai lu un verset : n'aie pas peur, car je suis avec toi."],
    ["desde ese día sentí paz. sé que estabas orando por nosotros.", "DÈSS-dé É-sé DI-a sènn-TI pass. sé ké èss-TA-bass o-RANN-do por no-SO-tross.", "Depuis ce jour-là, j'ai ressenti la paix. Je sais que tu as prié pour nous."],
    ["ojalá pudieras venir en Navidad. ¡te extrañamos!", "o-kha-LA pou-DYÉ-rass bé-NIR ènn na-bi-DAD. ¡té èkss-tra-GNA-moss!", "Si seulement tu pouvais venir à Noël. Tu nous manques !"],
  ], questions: [
    ["Comment va la mère maintenant ?", "Elle est sortie de l'hôpital", "Elle est encore à l'hôpital", "Elle est chez Sara"],
    ["Qu'est-ce qui a aidé l'amie à trouver la paix ?", "Un verset qu'elle a lu", "Un médicament", "Un appel"],
    ["Qu'est-ce qu'elle espère ?", "Que Sara vienne à Noël", "Que Sara écrive plus", "Pouvoir voyager"],
  ] },
];
