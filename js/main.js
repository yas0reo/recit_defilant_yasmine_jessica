import { createProgressBar } from "./progression.js";
import { animateIntro, animate as animateRoyaume } from "./chapitres/ch-01.js";
import { animate as animateDivine } from "./chapitres/ch-02.js";
import { animate as animateCataclysme } from "./chapitres/ch-03.js";
import { animate as animateRefuge } from "./chapitres/ch-04.js";
import { animate as animatePunition } from "./chapitres/ch-05.js";
import { animate as animateSilence } from "./chapitres/ch-06.js";
import { createNavigation } from "./navigation.js";


gsap.registerPlugin(ScrollTrigger);

animateIntro();

const chapitres = [
  ["le-royaume-sous-la-lune", animateRoyaume],
  ["lenvoyee-divine", animateDivine],
  ["le-cataclysme", animateCataclysme],
  ["le-dernier-refuge", animateRefuge],
  ["le-prix-a-payer", animatePunition],
  ["le-silence-eternel", animateSilence],
];

for (const [id, animate] of chapitres) {
  const section = document.getElementById(id);
  if (section) animate(section);
}

createNavigation([
  {
    id: "le-royaume-sous-la-lune",
    titre: "Le royaume sous la lune",
  },
  {
    id: "lenvoyee-divine",
    titre: "L’envoyée divine",
  },
  {
    id: "le-cataclysme",
    titre: "Le cataclysme",
  },
  {
    id: "le-dernier-refuge",
    titre: "Le dernier refuge",
  },
  {
    id: "le-prix-a-payer",
    titre: "Le prix à payer",
  },
  {
    id: "le-silence-eternel",
    titre: "Le silence éternel",
  },
]);

createProgressBar();
