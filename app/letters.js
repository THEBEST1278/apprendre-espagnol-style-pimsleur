// Spelling and sounds, for the Sounds tab: how Mexicans say what is written, in the order it is learned.
//   th – the spelling, shown big; name – a key word with that sound, said by the voice; rom – its guide;
//   kind – 'vowel', 'consonant' (a spelling) or 'stress' (a written accent); sound – the sound, short;
//   say – what the French narrator says about it; example – another word; same – a spelling that sounds
//   the same; note – optional
window.LETTERS = {
  groups: [
    {
      key: 'vowels', title: 'Sons 1 · Les cinq voyelles',
      items: [
        { id: 'L:a', th: 'a', name: 'casa', rom: 'KA-sa', kind: 'vowel', sound: 'a', say: 'a comme dans papa. Toujours pareil, court et net', example: { th: 'agua', rom: 'A-gwa', en: 'eau' } },
        { id: 'L:e', th: 'e', name: 'mesa', rom: 'MÉ-sa', kind: 'vowel', sound: 'é', say: 'e entre é et è, comme dans été. On le prononce toujours, même à la fin : jamais muet', example: { th: 'leche', rom: 'LÉ-tché', en: 'lait' } },
        { id: 'L:i', th: 'i', name: 'sí', rom: 'si', kind: 'vowel', sound: 'i', say: 'i comme dans midi', example: { th: 'vino', rom: 'BI-no', en: 'vin' } },
        { id: 'L:o', th: 'o', name: 'todo', rom: 'TO-do', kind: 'vowel', sound: 'o', say: 'o comme dans moto, court', example: { th: 'ojo', rom: 'O-kho', en: 'œil' } },
        { id: 'L:u', th: 'u', name: 'uno', rom: 'OU-no', kind: 'vowel', sound: 'ou', say: 'u se dit ou, comme dans loup. Jamais comme le u français', example: { th: 'luna', rom: 'LOU-na', en: 'lune' } },
      ],
    },
    {
      key: 'consonants-1', title: 'Sons 2 · h, j, ge, ll, y, ñ',
      items: [
        { id: 'L:h', th: 'h', name: 'hola', rom: 'O-la', kind: 'consonant', sound: 'muet', say: 'le h est toujours muet, comme en français', example: { th: 'hora', rom: 'O-ra', en: 'heure' } },
        { id: 'L:j', th: 'j', name: 'jugo', rom: 'KHOU-go', kind: 'consonant', sound: 'kh', say: 'j est la jota : un h fort, raclé au fond de la gorge, plus doux au Mexique', example: { th: 'gente', rom: 'KHÈNN-té', en: 'gens' }, same: 'ge' },
        { id: 'L:ge', th: 'ge', name: 'general', rom: 'khé-né-RAL', kind: 'consonant', sound: 'khé', say: 'g devant e ou i se dit comme j : la jota', example: { th: 'página', rom: 'PA-khi-na', en: 'page' }, same: 'j' },
        { id: 'L:ll', th: 'll', name: 'calle', rom: 'KA-yé', kind: 'consonant', sound: 'y', say: 'll se dit comme le y de yaourt', example: { th: 'pollo', rom: 'PO-yo', en: 'poulet' }, same: 'y' },
        { id: 'L:y', th: 'y', name: 'yo', rom: 'yo', kind: 'consonant', sound: 'y', say: 'y se dit comme le y de yaourt. Tout seul, y veut dire et, et se dit i', example: { th: 'mayo', rom: 'MA-yo', en: 'mai' }, same: 'll' },
        { id: 'L:ñ', th: 'ñ', name: 'niño', rom: 'NI-gno', kind: 'consonant', sound: 'gn', say: 'ñ se dit comme gn dans montagne', example: { th: 'mañana', rom: 'ma-GNA-na', en: 'demain' } },
      ],
    },
    {
      key: 'consonants-2', title: 'Sons 3 · ci, z, qu, gu, v',
      items: [
        { id: 'L:ci', th: 'ci', name: 'cine', rom: 'SI-né', kind: 'consonant', sound: 's', say: 'au Mexique, c devant e ou i se dit s, comme en français', example: { th: 'gracias', rom: 'GRA-syass', en: 'merci' }, same: 'z' },
        { id: 'L:z', th: 'z', name: 'zapato', rom: 'sa-PA-to', kind: 'consonant', sound: 's', say: 'au Mexique, z se dit s, jamais comme le z de zéro', example: { th: 'azul', rom: 'a-SOUL', en: 'bleu' }, same: 'ci' },
        { id: 'L:qu', th: 'qu', name: 'queso', rom: 'KÉ-so', kind: 'consonant', sound: 'k', say: 'qu se dit k, comme en français : le u est muet', example: { th: 'aquí', rom: 'a-KI', en: 'ici' } },
        { id: 'L:gu', th: 'gu', name: 'guitarra', rom: 'gui-TA-rra', kind: 'consonant', sound: 'g', say: 'gu devant e ou i se dit comme dans guitare : le u est muet', example: { th: 'guerra', rom: 'GUÉ-rra', en: 'guerre' }, note: 'avec le tréma, ü, on prononce le u : pingüino' },
        { id: 'L:v', th: 'v', name: 'vaca', rom: 'BA-ka', kind: 'consonant', sound: 'b', say: 'v se dit exactement comme b : le v français n\'existe pas', example: { th: 'vamos', rom: 'BA-moss', en: 'allons-y' }, same: 'b' },
      ],
    },
    {
      key: 'consonants-3', title: 'Sons 4 · r, rr, ch, x',
      items: [
        { id: 'L:r', th: 'r', name: 'pero', rom: 'PÉ-ro', kind: 'consonant', sound: 'r', say: 'le r simple est un seul petit coup de langue derrière les dents, jamais le r français de la gorge', example: { th: 'caro', rom: 'KA-ro', en: 'cher' } },
        { id: 'L:rr', th: 'rr', name: 'perro', rom: 'PÉ-rro', kind: 'consonant', sound: 'rr', say: 'rr est un r roulé : la langue vibre', example: { th: 'rosa', rom: 'RRO-sa', en: 'rose' }, note: 'un r au début d\'un mot se roule aussi' },
        { id: 'L:ch', th: 'ch', name: 'chile', rom: 'TCHI-lé', kind: 'consonant', sound: 'tch', say: 'ch se dit tch, comme dans tchèque', example: { th: 'mucho', rom: 'MOU-tcho', en: 'beaucoup' } },
        { id: 'L:x', th: 'x', name: 'México', rom: 'MÉ-khi-ko', kind: 'consonant', sound: 'kh', say: 'le x de México et de Oaxaca se dit comme j : la jota', example: { th: 'Oaxaca', rom: 'wa-KHA-ka', en: 'Oaxaca' }, note: 'dans la plupart des autres mots, c\'est ks, comme dans taxi ; dans les mots du nahuatl, parfois ch' },
      ],
    },
    {
      key: 'accents', title: 'Sons 5 · L\'accent écrit',
      items: [
        { id: 'L:á', th: 'á', name: 'papá', rom: 'pa-PA', kind: 'stress', sound: 'accent', say: 'l\'accent écrit marque la syllabe forte. Papa, c\'est la pomme de terre ; papá, c\'est papa', example: { th: 'está', rom: 'èss-TA', en: 'est' } },
        { id: 'L:é', th: 'é', name: 'café', rom: 'ka-FÉ', kind: 'stress', sound: 'accent', say: 'é n\'est pas un autre son que e : l\'accent dit seulement d\'appuyer sur cette syllabe', example: { th: 'inglés', rom: 'inn-GLÈSS', en: 'anglais' } },
        { id: 'L:í', th: 'í', name: 'día', rom: 'DI-a', kind: 'stress', sound: 'accent', say: 'sur i ou u, l\'accent sépare deux voyelles : dí-a, pas dya', example: { th: 'aquí', rom: 'a-KI', en: 'ici' } },
        { id: 'L:ó', th: 'ó', name: 'canción', rom: 'kann-SYONN', kind: 'stress', sound: 'accent', say: 'les mots en -ción portent toujours un accent', example: { th: 'corazón', rom: 'ko-ra-SONN', en: 'cœur' } },
        { id: 'L:ú', th: 'ú', name: 'música', rom: 'MOU-si-ka', kind: 'stress', sound: 'accent', say: 'l\'accent peut tomber loin de la fin du mot', example: { th: 'número', rom: 'NOU-mé-ro', en: 'numéro' } },
      ],
    },
  ],
};
