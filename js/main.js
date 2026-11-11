// PHASE 1 — Intégration statique

import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";
import * as ch04 from "./chapitres/ch-04.js";
import * as ch05 from "./chapitres/ch-05.js";
import * as ch06 from "./chapitres/ch-06.js";

// Enregistrer ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Chapitres et leurs modules d'animation
const chapitres = [
  { id: "la-foret", module: ch01 },
  { id: "la-tempete", module: ch02 },
  { id: "le-cataclysme", module: ch03 },
  { id: "le-dernier-refuge", module: ch04 },
  // Ajouter les identifiants des chapitres 4, 5 et 6
  // lorsque leurs sections HTML seront créées.
];

// Lancer les animations des sections existantes
chapitres.forEach(({ id, module }) => {
  const section = document.getElementById(id);

  if (section) {
    module.animate(section);
  }
});
