// CHAPITRE 5 — Mon ordre : étoiles et jugement, œil, larme qui tombe, puis obscurité.
// Les paragraphes sont animés par revealCaption, importé du fichier commun.
import { revealCaption } from "../caption.js";

export function animate(section) {
  // track est la grande zone de scroll; le CSS garde son contenu visible avec position: sticky.
  const track = section.querySelector(".punishment-main-scene");
  const stars = section.querySelector(".punishment-stars");
  const angryStar = stars?.querySelector(".punishment-star-angry");
  const portrait = section.querySelector(".punishment-portrait");
  const tearStart = section.querySelector(".punishment-tear-start");
  const tears = section.querySelector(".punishment-tears");
  const drop = section.querySelector(".punishment-drop");
  const darkness = section.querySelector(".darkness-overlay");
  // Je quitte si un élément indispensable manque, pour éviter une animation sur undefined.
  if (!track || !stars || !angryStar || !portrait || !tearStart || !tears || !drop || !darkness) return;
  // La version sans mouvement repose sur le CSS; main.js surveille aussi cette préférence.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Je prépare l’étoile centrale. transformOrigin fixe son point de grossissement.
  // drop-shadow crée sa lueur; au départ son alpha est à 0, donc elle est transparente.
  gsap.set(angryStar, {
    transformOrigin: "58% 34%",
    filter: "drop-shadow(0px 0px 0px rgba(220, 35, 45, 0))",
  });

  // Chaque caption contient un moment du récit. Je les cache avant de commencer.
  const captions = section.querySelectorAll(".punishment-caption");
  gsap.set(captions, { autoAlpha: 0 });

  const title = stars.querySelector(".chapter-title");
  // Cette timeline suit le scroll, sans pin JS : le bloc sticky est déjà défini en CSS.
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: track,
      start: "top top",
      // Fin quand le bas de la grande zone rejoint le bas de l’écran.
      end: "bottom bottom",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });

  const character = stars.querySelector(".punishment-character");
  if (character) gsap.set(character, { autoAlpha: 0 });
  if (title) timeline.to(title, { autoAlpha: 0, duration: 0.6 });
  // Réglages de revealCaption : durée d’entrée, décalage entre paragraphes, pause finale.
  // Avec scrub, ces durées répartissent la distance de scroll plutôt que des secondes fixes.
  const readingPace = { duration: 0.7, stagger: 0.9, hold: 0.7 };
  // Cette sous-timeline contient la lecture devant les divins et l’apparition de la déesse.
  const divineReading = revealCaption(captions[0], readingPace);
  if (character) {
    // La déesse entre avec le deuxième paragraphe.
    divineReading.fromTo(character,
      { autoAlpha: 0, y: 60 },
      { autoAlpha: 1, y: 0, duration: 1 },
      readingPace.stagger);
  }
  gsap.set([tearStart, tears, drop], { autoAlpha: 0 });
  const eyeReading = revealCaption(captions[1], readingPace);
  // Deux images se relaient : le début de la larme, puis la larme formée.
  // "<" fait commencer le deuxième fondu avec le précédent.
  const tearAnimation = gsap.timeline()
    .to(tearStart, { autoAlpha: 1, duration: 1 })
    .to(tearStart, { autoAlpha: 0, duration: 0.3 })
    .to(tears, { autoAlpha: 1, duration: 0.3 }, "<");
  // J’ajoute la formation de la larme au moment du deuxième paragraphe de cette lecture.
  eyeReading.add(tearAnimation, readingPace.stagger);

  // Les labels sont des repères : plusieurs effets peuvent commencer au même moment.
  timeline
    .set(captions[0], { autoAlpha: 1 })
    .addLabel("divinesAppear")
    // Chaque étoile descend et grandit légèrement. stagger décale leur entrée.
    .fromTo(stars.querySelectorAll(".punishment-star"),
      { autoAlpha: 0, y: -60, scale: 0.85 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 1.2, stagger: 0.3 },
      "divinesAppear")
    .add(divineReading, "divinesAppear")
    // La colère commence au troisième paragraphe : deux décalages après le départ.
    // L’étoile centrale grossit davantage et prend une lueur rouge.
    .to(angryStar, {
      scale: 1.3,
      filter: "drop-shadow(0px 0px 24px rgba(220, 35, 45, 0.95))",
      duration: 1.5,
      ease: "power1.inOut",
    }, "divinesAppear+=" + readingPace.stagger * 2)
    // Je place la fin de lecture d’après sa durée réelle avant de passer au portrait.
    .addLabel("divinesRead", "divinesAppear+=" + divineReading.duration())
    .to({}, { duration: 1.5 }, "divinesRead")
    // Petit rapprochement des étoiles, puis fondu vers le portrait : aucun zoom de l’œil ici.
    .to(stars, { scale: 1.15, duration: 1.5 })
    .to(stars, {
      // Sur mobile, je conserve la composition dans la largeur de l’écran.
      scale: () => (window.matchMedia("(max-width: 768px)").matches ? 1 : 1.15),
      duration: 1.5,
    })
    .to(portrait, { autoAlpha: 1, duration: 0.8 }, "<")
    .set(captions[0], { autoAlpha: 0 })
    .set(captions[1], { autoAlpha: 1 })
    .add(eyeReading)
    .to({}, { duration: 2 })
    .set(captions[1], { autoAlpha: 0 })
    .set(captions[2], { autoAlpha: 1 })
    // Troisième bloc de texte : la condamnation et la chute de la larme commencent ensemble.
    .addLabel("tearFalls")
    .add(revealCaption(captions[2], readingPace), "tearFalls")
    .to(tears, { autoAlpha: 0, duration: 0.3 }, "tearFalls")
    .to(tearStart, { autoAlpha: 1, duration: 0.3 }, "tearFalls")
    // La goutte descend de 45% de la hauteur du portrait et disparaît.
    // immediateRender: false empêche ce fromTo d’appliquer son départ avant son tour.
    .fromTo(drop, { autoAlpha: 1, y: 0 },
      {
        autoAlpha: 0,
        y: () => portrait.clientHeight * 0.45,
        duration: 1.5,
        ease: "power1.in",
        immediateRender: false,
      }, "tearFalls")
    .addLabel("condemnationRead", "tearFalls+=3")
    .to({}, { duration: 0.7 }, "condemnationRead")
    .to({}, { duration: 2 })
    .set(captions[2], { autoAlpha: 0 })
    .set(captions[3], { autoAlpha: 1 })
    // Dernier texte : le voile sombre commence à mi-chemin de son animation d’entrée.
    .addLabel("darknessBegins")
    .add(revealCaption(captions[3], readingPace), "darknessBegins")
    .to(darkness, { autoAlpha: 1, duration: 1.5 }, "darknessBegins+=" + readingPace.duration / 2)
    .to({}, { duration: 0.8 });
}
