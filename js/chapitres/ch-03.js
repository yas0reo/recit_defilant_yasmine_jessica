// Chapitre 3 — Le cataclysme

import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";

gsap.registerPlugin(ScrollTrigger);

// Phase 1 : les chapitres sont directement dans index.html.
// Chaque module anime sa propre section.

const chapitres = [
  { id: "la-foret", module: ch01 },
  { id: "la-tempete", module: ch02 },
  { id: "le-cataclysme", module: ch03 },
];

chapitres.forEach(({ id, module }) => {
  const section = document.getElementById(id);

  if (section) {
    module.animate(section);
  }
});
