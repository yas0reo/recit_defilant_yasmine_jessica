# Cahier de charges : la légende de la déesse de la lune 

**Équipe** : Yasmine Onekeo et Jessica Theoret

**Thème** : Une fiction

**Brainstorm FigJam** : https://www.figma.com/board/fB66VGG2JIyYgtb9sTI1PF/Brainstorm-figjam?node-id=0-1&t=psHx8eD93DalnUjI-1

**Storyboard Figma** : https://www.figma.com/design/GxlVy2m7Tha1nxAwTBqD4L/StoryBoard?node-id=2-280&t=spxyDlLQmh66ddY6-1

## 1. Le concept

Une déesse veillait sur l’ancien royaume, guidant et protégeant son peuple. Cependant, lorsque la corruption plongea le royaume dans la ruine, ses habitants furent condamnés à un terrible destin. Refusant d’obéir aux ordres, la déesse choisit de les sauver, mais fut punie pour sa désobéissance et scellée loin du monde.
[ quelle émotion ou quelle idée le visiteur doit retenir, et à qui il s'adresse.]

**En une phrase** : Une déesse protectrice désobéit aux ordres divins pour sauver son peuple de la corruption, mais fut punie et scellée pour sa désobéissance.

## 2. Le storyboard

[Le lien Figma, et 2 ou 3 phrases sur le déroulement général : comment le récit commence, où est le point culminant, comment il se termine.]

## 3. Les chapitres

6 à 8 chapitres, environ 100 à 250 mots chacun. Au plus 1 animation signature par chapitre, et au plus 2 sections épinglées dans tout le récit.

| #   | Titre                    | Ce que le chapitre raconte                  | Animation signature                      | Technique           | Médias                          | Responsable |
| --- | ------------------------ | ------------------------------------------- | ---------------------------------------- | ------------------- | ------------------------------- | ----------- |
| 1   |Le royaume sous la Lune | On est ou, le lieu.. | [Ex. Parallaxe des arbres au défilement] | [CSS au défilement] | [Ex. Image en calques, 3 plans] | [jessica]    |
| 2   |   L'Envoyée divine                     |   se quelle a fait, aider humain,...                                          |                                          |                     |                                 |             |
| 3   |    Le cataclysme                      |   lunes en éclats,chute brutale et la ruine complète du royaume.                                      |                                          |                     |                                 |             |
| 4   |    les sauver                      |    abrite les survivants et les guide vers un nouveau foyer.                                          |                                          |                     |                                 |             |
| 5   |   le prix a payer                       |   Pour avoir défié la volonté divine, est condamnée à la prison céleste                                          |                                          |                     |                                 |             |
| 6   |      ????                    |                                             |                                          |                     |                                 |             |
| 7   |                          |                                             |                                          |                     |                                 |             |
| 8   |                          |                                             |                                          |                     |                                 |             |

Vérification : chaque technique (CSS au défilement, GSAP + ScrollTrigger, IntersectionObserver) apparaît au moins une fois.

## 4. La matrice de responsabilités

| Élément                                                           | Responsable          | Ce que ça comprend               |
| ----------------------------------------------------------------- | -------------------- | -------------------------------- |
| Chapitres [numéros]                                               | jessica              | Contenu, intégration, animations |
| Chapitres [numéros]                                               | yasmine              | Contenu, intégration, animations |
| Média animable 1 : [format]                                       | jessica              | Préparation et intégration       |
| Média animable 2 : [format]                                       | yasmine              | Préparation et intégration       |
| Composant Vue : [navigateur de chapitres ou barre de progression] | [Prénom]             |                                  |
| _Fetch_ externe et dataviz                                        | [Prénom]             |                                  |
| Chargement des chapitres (JSON)                                   | [Prénom]             |                                  |
| Structure commune (HTML, CSS de base, mise en page)               | Ensemble             |                                  |

## 5. Le modèle de données

Un exemple d'objet chapitre, tel qu'il sera dans votre fichier JSON :

```json
{
  "id": 1,
  "titre": "La forêt s'éveille",
  "texte": "...",
  "medias": [
    { "type": "image", "src": "assets/images/foret-fond.webp", "alt": "..." }
  ]
}
```

[Ajoutez ou retirez des propriétés selon vos besoins, et expliquez en 1 ou 2 phrases vos choix.]

## 6. La dataviz

L'API sera choisie au cours du mer. 11 nov. Pour l'instant, décrivez l'idée.

- **Chapitre** : [numéro]
- **Genre de données souhaitées** : [ex. la température heure par heure dans une ville]
- **Ce qu'elles racontent dans le récit** : [1 ou 2 phrases]
- **Pistes d'API, si vous en avez trouvé** : [facultatif]

## 7. L'inventaire des médias

| Média | Chapitre | Source (produit, banque, IA) | Format | Responsable |
| ----- | -------- | ---------------------------- | ------ | ----------- |
|       |          |                              |        |             |

Médias animables choisis :

- [Prénom] : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]
- [Prénom] : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]

## 8. Les choix technologiques

[Pour chaque outil, 1 ou 2 phrases : pourquoi lui, pour ce projet.]

- **GSAP + ScrollTrigger** : [...]
- **Vue.js (CDN)** : [...]
- **Hébergement** : [...]
- **Autres** (Anime.js, Chart.js, etc., s'il y a lieu) : [...]

## 9. Le calendrier de l'équipe (jusqu'au prototype du 13 nov.)

| Semaine | [Prénom] | [Prénom] |
| ------- | -------- | -------- |
| 23 oct. |          |          |
| 28 oct. |          |          |
| 4 nov.  |          |          |
| 11 nov. |          |          |

## 10. Les risques et le plan B
faire des illustration plus simple. 
[2 ou 3 risques, et ce que vous couperez ou simplifierez si le temps manque. Ex. « Si la spritesheet prend trop de temps, on réduit à 8 images. »]
