// Chapitre 1

// Anime l'écran d'introduction au défilement : titre, poissons, textes et décor.
export function animateIntro() {
  // Cherche l'introduction et ses éléments visuels.
  const intro = document.querySelector(".intro");
  if (!intro) return;

  const scene = intro.querySelector(".intro-scene");
  const moon = intro.querySelector(".intro-moon");
  const bamboo = intro.querySelector(".intro-bamboo");
  const fishRight = intro.querySelector(".intro-fish-right");
  const fishLeft = intro.querySelector(".intro-fish-left");
  const title = intro.querySelector("h1");
  const textItems = [...intro.querySelectorAll(".intro-text")];

  // N'initialise pas l'animation si un élément requis manque.
  if (!scene || !moon || !bamboo || !fishRight || !fishLeft || !title || textItems.length < 2) return;

  // Désactive les animations si l'utilisateur préfère les mouvements réduits.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  gsap.set(fishRight, { opacity: 0, y: -180 });  // Déplace le poisson de 180 pixels vers le HAUT.
  gsap.set(fishLeft, { opacity: 0, y: 180 });   // Déplace le poisson de 180 pixels vers le BAS.
  gsap.set(textItems, { opacity: 0, y: 24 });  // Déplace les paragraphes de 24 pixels vers le BAS.

  // Lie la progression de l'animation au défilement et garde l'introduction à l'écran.
  gsap.timeline({
    scrollTrigger: {
      trigger: intro,
      start: "top top",
      end: () =>
        window.matchMedia("(max-width: 700px)").matches ? "+=180%" : "+=260%",
      scrub: true,
      pin: true,  // Garde la section intro fixe à l'écran pendant l'animation.
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },

    // les animations du titre h1, poissons et paragraphes.
  })
    .to(title, { y: 60, autoAlpha: 0, ease: "none" }, 0)
    .to(fishRight, { opacity: 1, y: 0, ease: "none" }, 0.08)
    .to(fishLeft, { opacity: 1, y: 0, ease: "none" }, 0.08)
    .to(textItems[0], { opacity: 1, y: 0, ease: "none" }, 0.48)   // Commence à 48 % de la timeline.
    .to(textItems[1], { opacity: 1, y: 0, ease: "none" }, 0.66)     // Commence à 66 % de la timeline.
    .to([moon, bamboo], { yPercent: 3, ease: "none" }, 0.66); // Déplace les deux éléments vers le BAS de 3 % de leur hauteur.
}

export function createMedia(chapter) {
  // Ce chapitre n'ajoute pas de contenu média généré automatiquement.
  return "";
}

// ANIMATIONS DES SECTIONS
// Anime les textes au défilement et déplace les couches selon la position du pointeur.
export function animate(section) {
  // Récupère les couches avec parallaxe, le conteneur et les paragraphes.
  const layers = [...section.querySelectorAll("[data-parallax-depth]")];
  const container = section.querySelector(".parallax-container");
  const textItems = section.querySelectorAll(
    ".royaume-texts p, .parallax-container > p",
  );

  // Épingle le conteneur et révèle ses paragraphes les uns après les autres.
  if (container && textItems.length) { //texts 
    gsap.set(textItems, { autoAlpha: 0, y: 26 });

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: () =>
          window.matchMedia("(max-width: 700px)").matches ? "+=200%" : "+=280%",
        scrub: true,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    textItems.forEach((item) => {
      timeline.to(item, {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
      });
    });
  }

  // Sans couches ou en mode mouvement réduit, ne configure pas la parallaxe.
  if (
    !layers.length ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  // Prépare des déplacements fluides en X et en Y pour chaque couche.
  const moveX = layers.map((layer) =>
    gsap.quickTo(layer, "x", { duration: 0.6, ease: "power3.out" }),
  );
  const moveY = layers.map((layer) =>
    gsap.quickTo(layer, "y", { duration: 0.6, ease: "power3.out" }), // Rend le mouvement fluide en ralentissant progressivement.
  );

  // Replace toutes les couches à leur position initiale quand le pointeur quitte la section.
  const reset = () => {
    moveX.forEach((move) => move(0));
    moveY.forEach((move) => move(0));
  };

  // Calcule la position du pointeur et applique un déplacement selon la profondeur de chaque couche.
  const onPointerMove = (event) => {
    if (event.pointerType === "touch") return;

    const bounds = section.getBoundingClientRect();
    const positionX = (event.clientX - bounds.left) / bounds.width - 0.9;  //position horizontale de la souris.
    const positionY = (event.clientY - bounds.top) / bounds.height - 0.5; //la position verticale de la souris.

    layers.forEach((layer, index) => {
      const depth = Number(layer.dataset.parallaxDepth);
      moveX[index](positionX * depth);
      moveY[index](positionY * depth);
    });
  };

  section.addEventListener("pointermove", onPointerMove);
  section.addEventListener("pointerleave", reset);
  // Retire les écouteurs quand l'animation de la section est détruite.
  return () => {
    section.removeEventListener("pointermove", onPointerMove);
    section.removeEventListener("pointerleave", reset);
  };
}
