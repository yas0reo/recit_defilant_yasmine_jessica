// Chapitre 2

// Ce chapitre n'ajoute pas de contenu média généré automatiquement.
export function createMedia(chapter) {
  return "";
}

// Anime l'introduction divine, le défilement horizontal et la scène de la déesse.
export function animate(section) {
  // Récupère les écrans et les éléments qui seront animés.
  const titleScreen = section.querySelector(".divine-title-screen");
  const content = section.querySelector(".divine-layout");
  const horizontalViewport = section.querySelector(".divine-horizontal-viewport");
  const horizontalTrack = section.querySelector(".divine-horizontal-track");
  const vetementsPanel = section.querySelector(".divine-panel-vetements");
  const recoltePanel = section.querySelector(".divine-panel-recolte");
  const vetements = vetementsPanel?.querySelector(".vetements");
  const recolte = recoltePanel?.querySelector(".recolte");
  const recolteText = recoltePanel?.querySelector(".divine-panel-text");
  const vetementsText = vetementsPanel?.querySelector(".divine-panel-text");
  const goddessScene = section.querySelector(".goddess-scene");
  const goddessLayers = goddessScene
    ? [...goddessScene.querySelectorAll(".goddess-layer")]
    : [];
  const goddessText = section.querySelector(".goddess-texts");
  const goddessParagraphs = goddessText?.querySelectorAll("p") ?? [];

  // Arrête l'animation si les éléments essentiels du chapitre sont absents.
  if (
    !titleScreen ||
    !content ||
    !horizontalViewport ||
    !horizontalTrack ||
    !vetements ||
    !recolte ||
    !vetementsText ||
    !recolteText ||
    !recoltePanel
  ) return;

  // Cache le contenu jusqu'à ce que l'écran-titre commence à disparaître.
  gsap.set(content, { autoAlpha: 0 });

  // Épingle l'écran-titre pendant le défilement, puis révèle le contenu.
  gsap.timeline({
    scrollTrigger: {
      trigger: titleScreen,
      start: "top top",
      end: "+=180%",
      scrub: 1.5,
      pin: titleScreen,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  })
    .to(titleScreen, { autoAlpha: 0, duration: 0.6 })
    .to(content, { autoAlpha: 1, duration: 0.6 }, "<");

  // Place les vêtements et les textes sous leur position finale avant leur entrée.
  gsap.set(vetements, { autoAlpha: 0, yPercent: 110 });
  gsap.set(vetementsText, { autoAlpha: 0, y: 40 });
  gsap.set(recolteText, { autoAlpha: 0, y: 40 });

  // Épingle la fenêtre et synchronise la séquence des deux panneaux avec le défilement.
  gsap.timeline({
    scrollTrigger: {
      trigger: horizontalViewport,
      start: "top top",
      end: () => `+=${window.innerHeight * 3}`,
      scrub: 1.2,
      pin: horizontalViewport,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  })
    .to(vetements, {
      autoAlpha: 1,
      yPercent: 0,
      duration: 1,
      ease: "power2.out",
    })
    .to(vetementsText, {
      autoAlpha: 1,
      y: 0,
      duration: 0.7,
      ease: "power2.out",
    }, ">0.15")
    // Laisse une pause après les vêtements avant de faire défiler vers la récolte.
    .to({}, { duration: 0.5 })
    .to(horizontalTrack, { xPercent: -50, duration: 1, ease: "none" })
    .to(recolteText, {
      autoAlpha: 1,
      y: 0,
      duration: 0.7,
      ease: "power2.out",
    }, ">0.1")
    .to({}, { duration: 0.5 });

  // Anime les couches de la déesse, puis fait apparaître ses paragraphes.
  if (goddessScene && goddessLayers.length && goddessParagraphs.length) {
    // Prépare les couches et les textes dans leur état initial, avant leur apparition.
    gsap.set(goddessLayers, { autoAlpha: 0, yPercent: 5, scale: 1.04 });
    gsap.set(goddessParagraphs, { autoAlpha: 0, y: 35 });

    // Maintient la scène à l'écran pendant l'apparition progressive des couches et du texte.
    const goddessTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: goddessScene,
        start: "top top",
        end: () => `+=${window.innerHeight * 4.5}`,
        scrub: 1.5,
        pin: goddessScene,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    // Fait apparaître les couches l'une après l'autre, puis les paragraphes.
    goddessTimeline
      .to(goddessLayers, {
        autoAlpha: 1,
        yPercent: 0,
        scale: 1,
        duration: 0.7,
        stagger: 0.4,
        ease: "power2.out",
      })
      .to(
        goddessParagraphs[0],
        { autoAlpha: 1, y: 0, duration: 0.8, ease: "power2.out" },
        ">0.15",
      )
      .to(
        goddessParagraphs[1],
        { autoAlpha: 1, y: 0, duration: 0.8, ease: "power2.out" },
        ">0.15",
      );

    // Ajoute un léger mouvement de parallaxe à la souris, sauf pour les appareils tactiles.
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Crée des déplacements fluides pour chaque couche.
      const moveX = goddessLayers.map((layer) =>
        gsap.quickTo(layer, "x", { duration: 0.6, ease: "power3.out" }),
      );
      const moveY = goddessLayers.map((layer) =>
        gsap.quickTo(layer, "y", { duration: 0.6, ease: "power3.out" }),
      );
      const reset = () => {
        moveX.forEach((move) => move(0));
        moveY.forEach((move) => move(0));
      };

      // Calcule la position de la souris et déplace chaque couche selon sa profondeur.
      const handlePointerMove = (event) => {
        if (event.pointerType === "touch") return;

        const bounds = goddessScene.getBoundingClientRect();
        const positionX = (event.clientX - bounds.left) / bounds.width - 0.5;
        const positionY = (event.clientY - bounds.top) / bounds.height - 0.5;

        goddessLayers.forEach((layer, index) => {
          const depth = Number(layer.dataset.parallaxDepth);
          moveX[index](positionX * depth);
          moveY[index](positionY * depth);
        });
      };

      goddessScene.addEventListener("pointermove", handlePointerMove);
      goddessScene.addEventListener("pointerleave", reset);
      // Retire les écouteurs lorsque l'animation du chapitre est nettoyée.
      return () => {
        goddessScene.removeEventListener("pointermove", handlePointerMove);
        goddessScene.removeEventListener("pointerleave", reset);
      };
    }
  }
}


