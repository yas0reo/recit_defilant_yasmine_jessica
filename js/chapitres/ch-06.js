// Ce chapitre n'ajoute pas de contenu média généré automatiquement.
export function createMedia(chapter) {
  return "";
}

// Anime la scène du silence, puis la scène suivante.
export function animate(section) {
  // Récupère les éléments de la scène du silence et de la scène qui la suit.
  const stage = section.querySelector(".silence-stage");
  const title = section.querySelector(".chapitre-section");
  const trapped = section.querySelector(".trapped");
  const chains = section.querySelector(".chains");
  const trappedText = section.querySelector(".trapped-text");
  const scene2 = section.nextElementSibling;
  const triste = scene2?.querySelector(".triste");
  const scene2Texts = scene2?.querySelectorAll(".scene2-text p");

  // Arrête si la structure HTML attendue n'est pas présente.
  if (
    !stage ||
    !title ||
    !trapped ||
    !chains ||
    !trappedText ||
    !scene2?.classList.contains("scene2") ||
    !triste ||
    !scene2Texts?.length
  ) return;
  // Respecte le réglage système qui réduit les animations.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Cache les éléments qui doivent apparaître pendant le défilement.
  gsap.set([trapped, chains, trappedText], { autoAlpha: 0 });

  // Épingle la scène du silence et révèle ses éléments dans l'ordre.
  gsap.timeline({
    scrollTrigger: {
      trigger: stage,
      start: "top top",
      end: () =>
        window.matchMedia("(max-width: 700px)").matches ? "+=250%" : "+=400%",
      scrub: true,
      pin: stage,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  })
    .to(title, { autoAlpha: 0, duration: 0.8 })
    .to(trapped, { autoAlpha: 1, duration: 1 })
    .to(trappedText, { autoAlpha: 1, duration: 0.6 }, "<")
    .to(chains, { autoAlpha: 1, duration: 1 })
    .to(stage, { autoAlpha: 0, duration: 0.8 });

  // Fait apparaître l'image triste en réduisant progressivement son agrandissement.
  gsap.timeline({
    scrollTrigger: {
      trigger: scene2,
      start: "top 85%",
      end: "bottom 50%",
      scrub: true,
      invalidateOnRefresh: true,
    },
  })

    .fromTo(
      triste,
      { autoAlpha: 0, scale: 4 },
      { autoAlpha: 1, scale: 2, duration: 2, ease: "none" }, //reduit la taille
    );
     
  // ANIMATION DE LA DEUXIÈME SCÈNE
  // Épingle la deuxième scène pendant que ses paragraphes apparaissent l'un après l'autre.
  gsap.timeline({
    scrollTrigger: {
      trigger: scene2,
      start: "top top", // Commence lorsque le haut de la scène atteint le haut de la fenêtre.
      end: () =>
        window.matchMedia("(max-width: 700px)").matches ? "+=300%" : "+=500%",
      scrub: true,
      pin: scene2,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  }).fromTo(
    scene2Texts,
    { autoAlpha: 0, y: 10 }, // Les paragraphes commencent invisibles et 10 pixels plus bas.
    { autoAlpha: 1, y: 0, duration: 2, stagger: 2, ease: "none" },
  );
}
