import { animateIntro, animate as animateRoyaume } from "./chapitres/ch-01.js";
import { animate as animateDivine } from "./chapitres/ch-02.js";
import { animate as animateCataclysme } from "./chapitres/ch-03.js";
import { animate as animateRefuge } from "./chapitres/ch-04.js";
import { animate as animatePunition } from "./chapitres/ch-05.js";

gsap.registerPlugin(ScrollTrigger);

animateIntro();

const chapitres = [
  ["le-royaume-sous-la-lune", animateRoyaume],
  ["lenvoyee-divine", animateDivine],
  ["le-cataclysme", animateCataclysme],
  ["le-dernier-refuge", animateRefuge],
  ["le-prix-a-payer", animatePunition],
];

for (const [id, animate] of chapitres) {
  const section = document.getElementById(id);
  if (section) animate(section);
}
