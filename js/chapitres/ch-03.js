// Chapitre 3 — Le cataclysme
// Scène 1 : La lune brisée
// Scène 2 : La pluie de météores

export function createMedia(chapter) {
  return "";
}

export function animate(section, chapter) {
  // SCÈNE 1 — LA LUNE BRISÉE

  const moon = section.querySelector(".moon");
  const crack = section.querySelector(".moon-crack");
  const fragments = section.querySelectorAll(".moon-fragment");
  const moonScene = section.querySelector(".moon-scene");

  if (moon && crack && fragments.length > 0 && moonScene) {
    gsap.from(moon, {
      opacity: 0,
      scale: 0.7,
      duration: 1.5,
      ease: "power2.out",
    });

    const moonTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: moonScene,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        markers: false,
      },
    });

    moonTimeline
      .fromTo(
        crack,
        { scaleY: 0, opacity: 0 },
        { scaleY: 1, opacity: 1, duration: 1 },
      )
      .fromTo(
        fragments,
        { opacity: 0, y: 0, x: 0, rotation: 0 },
        {
          opacity: 1,
          y: 180,
          x: (index) => (index - 1) * 90,
          rotation: (index) => (index - 1) * 35,
          duration: 1.5,
          stagger: 0.2,
        },
      );
  }

  // SCÈNE 2 — LA PLUIE DE MÉTÉORES

  const meteorScene = section.querySelector(".meteor-scene");
  const meteors = section.querySelectorAll(".meteor");
  const flash = section.querySelector(".meteor-flash");

  if (meteorScene && meteors.length > 0 && flash) {
    const meteorTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: meteorScene,
        start: "top 75%",
        end: "bottom 30%",
        scrub: true,
        markers: false,
      },
    });

    // Les météores traversent le ciel
    meteorTimeline.fromTo(
      meteors,
      {
        x: -250,
        y: -300,
        opacity: 0,
      },
      {
        x: 450,
        y: 550,
        opacity: 1,
        duration: 2,
        stagger: 0.25,
        ease: "power2.in",
      },
    );

    // Les météores disparaissent
    meteorTimeline.to(meteors, {
      opacity: 0,
      duration: 0.4,
      stagger: 0.1,
    });

    // Flash lumineux à l'impact
    meteorTimeline
      .to(flash, {
        opacity: 0.85,
        duration: 0.1,
      })
      .to(flash, {
        opacity: 0,
        duration: 0.3,
      });
  }

  // SCÈNE 3 — LES ÉCLAIRS

  const lightningScene = section.querySelector(".lightning-scene");
  const lightnings = section.querySelectorAll(".lightning");
  const lightningFlash = section.querySelector(".lightning-flash");

  if (lightningScene && lightnings.length > 0 && lightningFlash) {
    const lightningTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: lightningScene,
        start: "top 75%",
        end: "bottom 30%",
        scrub: true,
        markers: false,
      },
    });

    // Trois éclairs successifs
    lightnings.forEach((lightning) => {
      lightningTimeline
        .to(lightning, {
          opacity: 1,
          duration: 0.08,
        })
        .to(
          lightningFlash,
          {
            opacity: 0.65,
            duration: 0.05,
          },
          "<",
        )
        .to(lightning, {
          opacity: 0,
          duration: 0.12,
        })
        .to(
          lightningFlash,
          {
            opacity: 0,
            duration: 0.15,
          },
          "<",
        );
    });
  }

  // =====================================
  // SCÈNE 4 — LE MUR DE FLAMMES
  // =====================================

  const fireScene = section.querySelector(".fire-scene");
  const fireWall = section.querySelector(".fire-wall");
  const fireGlow = section.querySelector(".fire-glow");

  if (fireScene && fireWall && fireGlow) {
    const fireTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: fireScene,
        start: "top 80%",
        end: "bottom bottom",
        scrub: true,
        markers: false,
      },
    });

    // Le feu monte du bas vers le haut
    fireTimeline.fromTo(
      fireWall,
      {
        scaleY: 0,
      },
      {
        scaleY: 1,
        duration: 3,
        ease: "none",
        transformOrigin: "bottom center",
      },
    );

    // Une lueur orangée accompagne la montée du feu
    fireTimeline.fromTo(
      fireGlow,
      { opacity: 0 },
      { opacity: 1, duration: 2 },
      0.5,
    );
  }
}
