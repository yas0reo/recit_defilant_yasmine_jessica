# Cahier de charges : la légende de la déesse de la lune

**Équipe** : Yasmine Onekeo et Jessica Theoret

**Thème** : Une fiction

**Brainstorm FigJam** : https://www.figma.com/board/fB66VGG2JIyYgtb9sTI1PF/Brainstorm-figjam?node-id=0-1&t=psHx8eD93DalnUjI-1

**Storyboard Figma** : https://www.figma.com/design/GxlVy2m7Tha1nxAwTBqD4L/StoryBoard?node-id=2-280&t=spxyDlLQmh66ddY6-1

## 1. Le concept

Une déesse veillait sur l’ancien royaume, guidant et protégeant son peuple. Cependant, lorsque la corruption plongea le royaume dans la ruine, ses habitants furent condamnés à un terrible destin. Refusant d’obéir aux ordres, la déesse choisit de les sauver, mais fut punie pour sa désobéissance et scellée loin du monde.

**Émotion recherchée** : Faire ressentir l'émerveillement, la mélancolie et l'injustice d'un sacrifice oublié. Montrer que protéger ceux qu'on aime peut parfois signifier tout perdre.

**Public cible** : Adolescents et jeunes adultes qui aiment la fantasy, les mythologies, les univers de Genshin Impact et les histoires émotionnelles.

**En une phrase** : Une déesse protectrice désobéit aux ordres divins pour sauver son peuple de la corruption, mais fut punie et scellée pour sa désobéissance.

## 2. Le storyboard

Le récit commence dans un royaume paisible protégé par une déesse, jusqu'à ce qu'une mystérieuse corruption provoque sa destruction. Le point culminant survient lorsque la déesse défie les ordres divins pour sauver son peuple, entraînant son emprisonnement éternel.

(si nous avons le temps...)
Des siècles plus tard, son sacrifice est oublié, mais une petite fille découvre son sanctuaire et rallume une lumière, laissant une fin remplie d'espoir.

Le lien Figma : https://www.figma.com/design/GxlVy2m7Tha1nxAwTBqD4L/StoryBoard?node-id=2-280&t=spxyDlLQmh66ddY6-1

## 3. Les chapitres

| #   | Titre                   | Ce que le chapitre raconte                                                                   | Animation signature                                                                           | Technique            | Médias                                                         | Responsable |
| --- | ----------------------- | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | -------------------- | -------------------------------------------------------------- | ----------- |
| 1   | Le royaume sous la Lune | Présentation d'un royaume paisible, entouré de montagnes, de bambous et de temples.          | Parallaxe des montagnes, des nuages et des temples pour découvrir progressivement le royaume. | CSS au défilement    | Image en calques : montagnes, nuages, temples, lune            | [jessica]   |
| 2   | L'Envoyée divine        | Une déesse descend du ciel pour guider et protéger les humains.                              | La déesse apparaît dans une lumière dorée et descend doucement du ciel.                       | IntersectionObserver | Illustration PNG transparente de la déesse, halo lumineux      | [jessica]   |
| 3   | Le Cataclysme           | La corruption envahit le royaume. La lune se fissure et les bâtiments s'effondrent.          | La lune se fissure puis éclate en fragments, plongeant le royaume dans l'obscurité.           | GSAP + ScrollTrigger | SVG de la lune fissurée, fragments, calques de corruption      | [yasmine]   |
| 4   | Le Dernier Refuge       | Désobéissant aux dieux, la déesse protège les survivants et les guide vers un nouveau foyer. | Une barrière magique dorée se déploie autour des survivants et repousse la corruption.        | GSAP + ScrollTrigger | Illustration des survivants, barrière magique SVG              | [yasmine]   |
| 5   | Le Prix à payer         | Les dieux condamnent la déesse pour avoir défié leur volonté.                                | Des chaînes célestes surgissent et s'enroulent autour de la déesse jusqu'à former un sceau.   | GSAP + ScrollTrigger | Illustration de la déesse, chaînes célestes SVG                | [yasmine]   |
| 6   | Le Silence éternel      | Scellée dans un sanctuaire oublié, la déesse disparaît du monde des humains.                 | La silhouette lumineuse de la déesse s'efface progressivement derrière le sceau céleste.      | CSS au défilement    | Sanctuaire en ruines, silhouette lumineuse transparente, sceau | [jessica]   |

Vérification : chaque technique (CSS au défilement, GSAP + ScrollTrigger, IntersectionObserver) apparaît au moins une fois.

## 4. La matrice de responsabilités

| Élément                                                                | Responsable | Ce que ça comprend                                                                  |
| ---------------------------------------------------------------------- | ----------- | ----------------------------------------------------------------------------------- |
| Chapitres [1,2,6]                                                      | jessica     | Contenu, intégration, animations                                                    |
| Chapitres [3,4,5]                                                      | yasmine     | Contenu, intégration, animations                                                    |
| Média animable 1 : [image en calques pour la parallaxe du chapitre 1.] | jessica     | Préparation et intégration                                                          |
| Média animable 2 : [SVG de la lune fissurée pour le chapitre 3.]       | yasmine     | Préparation et intégration                                                          |
| Composant Vue : [navigateur de chapitres ou barre de progression]      | jessica     | Barre de progression des chapitres.                                                 |
| _Fetch_ externe et dataviz                                             | yasmine     | Récupération des données et graphique de l'évolution de la pollution atmosphérique. |
| Chargement des chapitres (JSON)                                        | Ensemble    |                                                                                     |
| Structure commune (HTML, CSS de base, mise en page)                    | yasmine     |                                                                                     |
| Extension GSAP : splitText, chapitre [1,2,3,4,5,6]                     | yas & jess  | L'effet et son intégration                                                          |

## 5. Le modèle de données

Un exemple d'objet chapitre, tel qu'il sera dans votre fichier JSON :
Utilisation d'exemple avec le chapitre 3

```json
{
  "id": "le-cataclysme",
  "numero": 3,
  "titre": "Le Cataclysme",
  "type": "cinematique",
  "texte": [
    "Autrefois, le royaume vivait en paix ...",
    "Mais un jour, une étrange corruption commença à se répandre...",
    "La lune se fissura, les terres s'assombrirent et le royaume sombra dans le chaos."
  ],
  "medias": [
    {
      "type": "calque",
      "src": "assets/images/royaume.webp",
      "alt": "Vue du royaume avant sa destruction"
    },
    {
      "type": "calque",
      "src": "assets/images/lune-fissuree.webp",
      "alt": "Lune fissurée dans le ciel"
    },
    {
      "type": "svg",
      "src": "assets/images/corruption.svg",
      "alt": "Corruption se propageant dans le royaume"
    },
    {
      "type": "image",
      "src": "assets/images/royaume-ruines.webp",
      "alt": "Royaume détruit après le cataclysme"
    }
  ],
  "animation": {
    "technique": "GSAP + ScrollTrigger",
    "effets": ["parallaxe", "fissure", "assombrissement", "transition"]
  },
  "responsable": "Yasmine"
}
```

Le JSON est structuré de cette façon pour faciliter l'organisation et la gestion des chapitres du scrollytelling. Le texte est séparé en paragraphes pour apparaître progressivement, les médias sont regroupés pour gérer plusieurs éléments visuels, et les animations sont définies séparément pour faciliter leur modification et leur réutilisation.

## 6. La dataviz

L'API sera choisie au cours du mer. 11 nov. Pour l'instant, décrivez l'idée.

- **Chapitre** : [3] - Le cataclysme
- **Genre de données souhaitées** : La polution de l'air au fils des années pour représenter symboliquement la propagation de la corruption dans le royaume.
- **Ce qu'elles racontent dans le récit** : Plus les données augmentent, plus le royaume s'assombrit et se dégrade. Là ou un environnement peut progressivement devenir inhabitable.
- **Pistes d'API, si vous en avez trouvé** : Public API - environnement - [AirNow] US EPA air quality data and forecasts

## 7. L'inventaire des médias

| Média            | Chapitre | Source (produit, banque, IA) | Format | Responsable |
| ---------------- | -------- | ---------------------------- | ------ | ----------- |
| lune             | 1        | photoshop                    | png    | jessica     |
| royaume          | 1        | photoshop                    | png    | yasmine     |
| déesse           | 2        | photoshop                    | png    | jessica     |
| cadre            | 2        | photoshop                    | png    | yasmine     |
| lune brisée      | 3        | photoshop                    | png    | jessica     |
| bombe de feux    | 3        | photoshop                    | png    | jessica     |
| feux             | 3        | photoshop                    | png    | jessica     |
| éclaire          | 3        | photoshop                    | png    | yasmine     |
| royaume détruit  | 3        | photoshop                    | png    | jessica     |
| oeuil            | 5        | photoshop                    | png    | jessica     |
| divins supérieur | 5        | photoshop                    | png    | yasmine     |
| chaines          | 6        | photoshop                    | png    | yasmine     |

Médias animables choisis :

- yasmine : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [3]
- jessica : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [2]

## 8. Les choix technologiques

[Pour chaque outil, 1 ou 2 phrases : pourquoi lui, pour ce projet.]

- **GSAP + ScrollTrigger** : [...]
- **Vue.js (CDN)** : [...]
- **Hébergement** : [...]
- **Autres** (Anime.js, Chart.js, etc., s'il y a lieu) : [...]

## 9. Le calendrier de l'équipe (jusqu'au prototype du 13 nov.)

| Semaine | Yasmine | Jessica |
| ------- | -------- | -------- |
| 23 oct. | Finaliser la direction artistique  | Finaliser le storyboard, préparer les illustrations  |
| 28 oct. |  Intégrer les chapitres 3, 4 et 5         |  Intégrer les chapitres 1, 2 et 6        |
| 4 nov.  |    commencer les animations GSAP/CSS      |  commencer les animations GSAP/CSS        |
| 11 nov. |      modifier des animations et ajoue de vue.js  |   modifier des illustrations, animations et ajoue de vue.js      |

## 10. Les risques et le plan B

faire des illustration plus simple.
[2 ou 3 risques, et ce que vous couperez ou simplifierez si le temps manque. Ex. « Si la spritesheet prend trop de temps, on réduit à 8 images. »]
