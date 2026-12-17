// CHAPITRE 4 — Je garde la scène fixe pendant que le scroll fait avancer le récit.
// Le décor glisse à gauche, la déesse avance un peu à droite et les textes se succèdent.
import { revealCaption } from "../caption.js";

export function animate(section) {
  // Je récupère la scène, les deux blocs de texte, la déesse et les bandes du décor.
  const stage = section.querySelector(".refuge-stage");
  const title = stage?.querySelector(".chapter-title");
  const captions = stage?.querySelectorAll(".refuge-caption");
  const goddess = stage?.querySelector(".goddess-guide-image");
  const miniPerson = stage?.querySelector(".mini-person-image");
  const landscape = stage?.querySelectorAll(".refuge-landscape");
  // Il faut les éléments et exactement deux blocs de texte pour construire cette séquence.
  if (!title || captions.length !== 2 || !goddess || !miniPerson) return;
  // Si le mouvement réduit est demandé, je laisse la présentation statique prévue en CSS.
  // main.js contrôle aussi cette préférence pour l’ensemble des chapitres.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Départ hors écran à gauche : offsetLeft + offsetWidth inclut sa position et sa largeur.
  // autoAlpha: 0 cache aussi sa visibilité; x est en pixels, xPercent en % de sa propre largeur.
  gsap.set(goddess, { autoAlpha: 0, xPercent: 0, x: () => -(goddess.offsetLeft + goddess.offsetWidth), y: 0 });
  gsap.set(captions, { autoAlpha: 0 });
  gsap.set(miniPerson, {
    autoAlpha: 1,
    xPercent: 0,
    x: 0,
    y: 0,
  });

  // Sous-timeline de lecture : un bloc apparaît, ses paragraphes montent, puis il laisse place au suivant.
  // Les animations sur {} sont des pauses de lecture dans la progression du scroll.
  const reading = gsap.timeline()
    .set(captions[0], { autoAlpha: 1 })
    .add(revealCaption(captions[0]))
    .to({}, { duration: 2 })
    .to(captions[0], { autoAlpha: 0, duration: 0.3 })
    .set(captions[1], { autoAlpha: 1 })
    .add(revealCaption(captions[1]))
    .to({}, { duration: 2 });

  // Timeline principale : elle contient la lecture et les mouvements du décor.
  // ease: none donne une progression régulière, sans accélération ajoutée.
  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: stage,
      // Début quand le haut de la scène touche le haut de l’écran.
      start: "top top",
      // Distance = 8 fois la hauteur de la scène : plus elle est longue, plus on a de scroll pour lire.
      end: () => `+=${stage.clientHeight * 8}`,
      // scrub lie la timeline au défilement; pin garde la scène en place pendant ce temps.
      scrub: true,
      pin: true,
      invalidateOnRefresh: true,
    },
  });

  // "<" synchronise l’entrée de la déesse avec le fondu du titre.
  // Le label walk sert ensuite de départ commun à la lecture, la déesse et le paysage.
  timeline
    .to(title, { autoAlpha: 0, duration: 0.6 })
    .to(goddess, { autoAlpha: 1, x: 0, duration: 0.5 }, "<")
    .addLabel("walk")
    .add(reading, "walk")
    // reading.duration() donne la durée complète de la lecture : les déplacements durent autant.
    .to(goddess, { xPercent: 12, duration: reading.duration() }, "walk")
    // Les bandes font 200% de largeur en CSS. -50% de leur largeur = une largeur d’écran.
    // Les images répétées donnent le raccord du décor; il n’y a pas de boucle automatique ici.
    .fromTo(landscape,
      { xPercent: 0 },
      { xPercent: -50, duration: reading.duration() },
      "walk");
}
