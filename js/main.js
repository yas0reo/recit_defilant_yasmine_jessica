import { animate as animateCataclysme } from "./chapitres/ch-03.js";
import { animate as animateRefuge } from "./chapitres/ch-04.js";
import { animate as animatePunition } from "./chapitres/ch-05.js";

gsap.registerPlugin(ScrollTrigger);

const chapitres = [
  ["le-cataclysme", animateCataclysme],
  ["le-dernier-refuge", animateRefuge],
  ["le-prix-a-payer", animatePunition],
];

for (const [id, animate] of chapitres) {
  const section = document.getElementById(id);
  if (section) animate(section);
}
