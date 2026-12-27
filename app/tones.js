// Spanish has no tones, so the engine's tone tools (from the Thai course) stay switched off: check() never finds
// a tone. What is used here is SOUNDS, the pairs for Listen › Tricky sounds: words that differ in one sound a
// French speaker easily mixes up, and KINDS, their labels.
//   { key, kind, title, words: [[Spanish, pronunciation, meaning], ...] }
(function () {
  const SOUNDS = [
    { key: 'r-1', kind: 'r', title: 'r ou rr', words: [['pero', 'PÉ-ro', 'mais'], ['perro', 'PÉ-rro', 'chien']] },
    { key: 'r-2', kind: 'r', title: 'r ou rr', words: [['caro', 'KA-ro', 'cher'], ['carro', 'KA-rro', 'voiture']] },
    { key: 'r-3', kind: 'r', title: 'r ou rr', words: [['cero', 'SÉ-ro', 'zéro'], ['cerro', 'SÉ-rro', 'colline']] },
    { key: 'j-1', kind: 'j', title: 'j ou r', words: [['caja', 'KA-kha', 'boîte'], ['cara', 'KA-ra', 'visage']] },
    { key: 'j-2', kind: 'j', title: 'j ou r', words: [['ojo', 'O-kho', 'œil'], ['oro', 'O-ro', 'or']] },
    { key: 'j-3', kind: 'j', title: 'j ou r', words: [['jota', 'KHO-ta', 'la lettre j'], ['rota', 'RRO-ta', 'cassée']] },
    { key: 'vowel-1', kind: 'vowel', title: 'e ou a à la fin', words: [['este', 'ÈSS-té', 'ce, celui-ci'], ['esta', 'ÈSS-ta', 'cette, celle-ci']] },
    { key: 'vowel-2', kind: 'vowel', title: 'e ou a à la fin', words: [['come', 'KO-mé', 'il mange'], ['coma', 'KO-ma', 'virgule']] },
    { key: 'stress-1', kind: 'stress', title: 'quelle syllabe est forte ?', words: [['papa', 'PA-pa', 'pomme de terre'], ['papá', 'pa-PA', 'papa']] },
    { key: 'stress-2', kind: 'stress', title: 'quelle syllabe est forte ?', words: [['hablo', 'A-blo', 'je parle'], ['habló', 'a-BLO', 'il a parlé']] },
    { key: 'stress-3', kind: 'stress', title: 'quelle syllabe est forte ?', words: [['esta', 'ÈSS-ta', 'cette'], ['está', 'èss-TA', 'est']] },
    { key: 'stress-4', kind: 'stress', title: 'quelle syllabe est forte ?', words: [['como', 'KO-mo', 'je mange ; comme'], ['comió', 'ko-MYO', 'il a mangé']] },
    { key: 'stress-5', kind: 'stress', title: 'quelle syllabe est forte ?', words: [['trabajo', 'tra-BA-kho', 'je travaille ; travail'], ['trabajó', 'tra-ba-KHO', 'il a travaillé']] },
  ];
  const KINDS = { r: 'r ou rr', j: 'j ou r', vowel: 'Voyelle finale', stress: 'Accent' };
  const api = {
    check: () => null,
    SOUNDS, KINDS,
    // what the engine expects of a language with tones or stress marks, empty:
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, CONTRASTS: [], CHANGES: [],
    CHART: { heads: [], rows: {}, cols: [] },
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
