// Chapitre 4 — Le dernier refuge
// Scène 1 : La déesse découvre les ravages

export function createMedia(chapter) {
  return "";
}

export function animate(section, chapter) {
  const scene1 = section.querySelector(".refuge-scene-1");
  const goddess = section.querySelector(".goddess");
  const destructions = section.querySelectorAll(".destruction");

  if (scene1 && goddess && destructions.length > 0) {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: scene1,
        start: "top 75%",
        end: "bottom 30%",
        scrub: true,
        markers: false,
      },
    });

    // La déesse apparaît progressivement
    timeline.from(goddess, {
      opacity: 0,
      y: 100,
      duration: 1.5,
      ease: "power2.out",
    });

    // Les débris apparaissent
    timeline.from(destructions, {
      opacity: 0,
      y: 80,
      rotation: -15,
      duration: 1,
      stagger: 0.3,
      ease: "power2.out",
    });

    // La déesse recule légèrement
    timeline.to(goddess, {
      x: -30,
      rotation: -5,
      duration: 0.8,
      ease: "power1.inOut",
    });
  }

  // SCÈNE 2 — LA DÉESSE PROTÈGE LES PAYSANS

  const scene2 = section.querySelector(".refuge-scene-2");
  const goddessArm = section.querySelector(".goddess-arm");
  const villagers = section.querySelectorAll(".villager");
  const protectionGlow = section.querySelector(".protection-glow");
  const safeZone = section.querySelector(".safe-zone");

  if (
    scene2 &&
    goddessArm &&
    villagers.length > 0 &&
    protectionGlow &&
    safeZone
  ) {
    const timeline2 = gsap.timeline({
      scrollTrigger: {
        trigger: scene2,
        start: "top 75%",
        end: "bottom 30%",
        scrub: true,
        markers: false,
      },
    });

    // La déesse tend le bras vers le refuge
    timeline2.fromTo(
      goddessArm,
      { rotation: 65 },
      {
        rotation: -20,
        duration: 1,
        ease: "power2.out",
      },
    );

    // Le refuge s'illumine
    timeline2.to(safeZone, {
      opacity: 1,
      scale: 1.1,
      duration: 1,
    });

    // Les paysans avancent vers le refuge
    timeline2.to(villagers, {
      x: 90,
      duration: 2,
      stagger: 0.3,
      ease: "power1.inOut",
    });

    // Une lumière protectrice apparaît
    timeline2.to(
      protectionGlow,
      {
        opacity: 1,
        scale: 1.2,
        duration: 1.5,
      },
      "<",
    );
  }
}
