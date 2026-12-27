# Apprendre l'espagnol à l'oreille

*Español de oído*

Un cours gratuit d'**espagnol du Mexique**, qui s'apprend **en écoutant et en parlant, sans avoir à lire au début**.
C'est comme Pimsleur et Anki réunis. Le narrateur parle français ; les voix parlent espagnol, et **719 phrases sont
dites par un vrai locuteur natif du Mexique**.

Il est fait à partir de [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) de NewhopeLaw : la même méthode et
le même moteur, avec une appli en français et l'espagnol comme langue à apprendre.

## Comment l'utiliser

1. **Chaque jour : Mots.** Touche Commencer. Environ 15 minutes.
2. **Après chaque unité : Parler.** Sa leçon met les mots dans une conversation. Mains libres, de 20 à 30 minutes.
3. **Dès la deuxième semaine : Sons.** Comment l'espagnol s'écrit et se dit, quelques minutes par jour.
4. **Quelques minutes, quand tu peux : Écouter › Sons difficiles et Phrases nouvelles.**

La carte **Aujourd'hui** dans Mots dit toujours quoi faire ensuite. Voir [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## La prononciation

- **Un guide de prononciation avec les lettres du français,** la syllabe forte en CAPITALES : *gracias* est *GRA-syass*,
  *mucho gusto* est *MOU-tcho GUSS-to*. *kh* est la jota, un h fort ; *rr* est le r roulé ; toutes les lettres se disent.
- **L'espagnol du Mexique :** *z*, *ce* et *ci* se disent s, *ll* se dit y. *Tú* et *ustedes*, pas de *vosotros*.
- **À lui ou à elle :** le cours t'apprend ta propre forme (*cansado*, *cansada*) et celle de la personne à qui tu parles.
- **Écouter › Sons difficiles :** des paires comme *pero / perro*, *ojo / oro*, *papa / papá*.
- **Touche n'importe quel mot** dans le texte qui s'allume : sa carte montre comment il se dit et ce qu'il veut dire.

### Les voix

De vrais enregistrements d'un locuteur natif, quand ils existent (719 phrases). Le reste est dit par les voix
neuronales de Microsoft en espagnol du Mexique, Jorge (ici Diego) et Dalia (Sofía), faites avec
[edge-tts](https://github.com/rany2/edge-tts). Le narrateur français est la voix du navigateur. Les nouveaux
enregistrements se font dans [record.html](record.html), voir [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## État

- **50 unités, A1, A2 et B1 :** 551 phrases, 50 conversations, 145 phrases nouvelles à écouter, 12 petits textes, 6 chansons.
- Chaque phrase doit être relue par un locuteur natif : [docs/REVIEW.md](docs/REVIEW.md).

## Le paquet Anki

Tout le cours (sauf les chansons) est aussi un paquet Anki, avec les mêmes enregistrements. `.github/workflows/anki.yml`
le refait quand le cours ou ses enregistrements changent, et l'attache à la [version anki](../../releases/tag/anki).

## Ajouter des phrases

Ajoute une entrée à une unité dans `app/course.js`. Puis :

```sh
node tools/check_course.js          # erreurs : sens manquants, guide mot par mot
python3 tools/generate_audio.py     # les voix de chaque nouvelle phrase (pip install edge-tts)
node tools/recording_list.js        # les listes pour enregistrer
sh tools/bump.sh                    # nouvelle version, pour que les applis installées se mettent à jour
```

## Licence

CC BY-SA 4.0, comme le cours de thaï dont il est tiré. Voir [LICENSE](LICENSE).
