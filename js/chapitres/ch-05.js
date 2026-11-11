// Chapitre 5 — Le prix à payer
// Scène 1 : La déesse face aux divins

export function createMedia(chapter) {
  return "";
}

export function animate(section, chapter) {
  // SCÈNE 1 — LA DÉESSE FACE AUX DIVINS

  const scene1 = section.querySelector(".punishment-scene-1");
  const goddess = section.querySelector(".goddess-trial");
  const divineBeings = section.querySelectorAll(".divine-being");
  const divineAura = section.querySelector(".divine-aura");

  if (scene1 && goddess && divineBeings.length > 0 && divineAura) {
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

    // Les êtres divins apparaissent un à un
    timeline.from(divineBeings, {
      opacity: 0,
      y: -100,
      scale: 1.3,
      duration: 1.5,
      stagger: 0.4,
      ease: "power2.out",
    });

    // L'aura menaçante se développe
    timeline.fromTo(
      divineAura,
      {
        opacity: 0,
        scale: 0.5,
      },
      {
        opacity: 1,
        scale: 1.2,
        duration: 2,
        ease: "power1.inOut",
      },
    );
  }

  // SCÈNE 2 — LA PUNITION

  const scene2 = section.querySelector(".punishment-scene-2");
  const goddessPunished = section.querySelector(".goddess-punished");
  const judges = section.querySelectorAll(".judge");
  const punishmentEnergy = section.querySelector(".punishment-energy");

  if (scene2 && goddessPunished && judges.length > 0 && punishmentEnergy) {
    const timeline2 = gsap.timeline({
      scrollTrigger: {
        trigger: scene2,
        start: "top 75%",
        end: "bottom 30%",
        scrub: true,
        markers: false,
      },
    });

    // Les divins se rapprochent de la déesse
    timeline2.to(judges, {
      x: (index) => (index === 0 ? 70 : index === 1 ? -70 : 0),
      y: 40,
      duration: 2,
      ease: "power1.inOut",
    });

    // L'énergie de la punition apparaît
    timeline2.fromTo(
      punishmentEnergy,
      {
        opacity: 0,
        scale: 0.4,
      },
      {
        opacity: 1,
        scale: 1.4,
        duration: 1.5,
        ease: "power2.out",
      },
    );

    // La déesse s'abaisse sous l'effet du pouvoir
    timeline2.to(goddessPunished, {
      y: 70,
      scaleY: 0.8,
      duration: 1.5,
      ease: "power2.in",
    });
  }

  // SCÈNE 3 — ZOOM SUR L'ŒIL

  const scene3 = section.querySelector(".punishment-scene-3");
  const goddessFace = section.querySelector(".goddess-face");
  const goddessEye = section.querySelector(".goddess-eye");

  if (scene3 && goddessFace && goddessEye) {
    const timeline3 = gsap.timeline({
      scrollTrigger: {
        trigger: scene3,
        start: "top 75%",
        end: "bottom 30%",
        scrub: true,
        markers: false,
      },
    });

    // Le visage apparaît progressivement
    timeline3.from(goddessFace, {
      opacity: 0,
      scale: 0.7,
      duration: 1,
      ease: "power2.out",
    });

    // Zoom progressif vers l'œil
    timeline3.to(goddessFace, {
      scale: 4,
      duration: 3,
      ease: "power1.inOut",
      transformOrigin: "center center",
    });

    // L'œil devient le point central
    timeline3.to(
      goddessEye,
      {
        scale: 1.3,
        duration: 1,
        ease: "power1.inOut",
      },
      "<",
    );
  }

  // SCÈNE 4 — L'ŒIL SE FERME

  const scene4 = section.querySelector(".punishment-scene-4");
  const eyelidTop = section.querySelector(".eyelid-top");
  const eyelidBottom = section.querySelector(".eyelid-bottom");

  if (scene4 && eyelidTop && eyelidBottom) {
    const timeline4 = gsap.timeline({
      scrollTrigger: {
        trigger: scene4,
        start: "top 75%",
        end: "bottom 30%",
        scrub: true,
        markers: false,
      },
    });

    // Les deux paupières se ferment progressivement
    timeline4.fromTo(
      eyelidTop,
      { scaleY: 0 },
      {
        scaleY: 1,
        duration: 2,
        ease: "none",
        transformOrigin: "top center",
      },
    );

    timeline4.fromTo(
      eyelidBottom,
      { scaleY: 0 },
      {
        scaleY: 1,
        duration: 2,
        ease: "none",
        transformOrigin: "bottom center",
      },
      0,
    );
  }

  // SCÈNE 5 — TRANSITION VERS LE NOIR

  const scene5 = section.querySelector(".punishment-scene-5");
  const darknessOverlay = section.querySelector(".darkness-overlay");

  if (scene5 && darknessOverlay) {
    const timeline5 = gsap.timeline({
      scrollTrigger: {
        trigger: scene5,
        start: "top 75%",
        end: "bottom bottom",
        scrub: true,
        markers: false,
      },
    });

    // Le noir envahit progressivement l'écran
    timeline5.fromTo(
      darknessOverlay,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 3,
        ease: "none",
      },
    );
  }
}
