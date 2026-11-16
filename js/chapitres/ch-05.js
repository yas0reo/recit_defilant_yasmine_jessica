export function animate(section) {
  const track = section.querySelector(".punishment-main-scene");
  const scenes = [
    section.querySelector(".punishment-scene-1"),
    section.querySelector(".punishment-scene-2"),
    section.querySelector(".punishment-scene-3"),
    section.querySelector(".punishment-scene-4"),
    section.querySelector(".punishment-scene-5"),
  ];

  if (!track || scenes.some((scene) => !scene)) return;

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
    },
  });

  const goddess = section.querySelector(".goddess-trial");
  const divines = section.querySelectorAll(".divine-being");
  const aura = section.querySelector(".divine-aura");

  gsap.set([goddess, ...divines], { autoAlpha: 0 });
  gsap.set(aura, { autoAlpha: 0 });

  timeline
    .set(scenes[0], { autoAlpha: 1 })
    .fromTo(
      goddess,
      { autoAlpha: 0, y: 80 },
      { autoAlpha: 1, y: 0, duration: 1 },
    )
    .fromTo(
      divines,
      { autoAlpha: 0, y: -100 },
      {
        autoAlpha: 1,
        y: 0,
        stagger: 0.3,
        duration: 1,
      },
    )
    .to(aura, {
      autoAlpha: 1,
      duration: 1,
    })
    .to([goddess, ...divines, aura], {
      autoAlpha: 0,
      duration: 0.8,
    })
    .set(scenes[0], { autoAlpha: 0 });

  const punished = section.querySelector(".goddess-punished");
  const judges = section.querySelectorAll(".judge");
  const energy = section.querySelector(".punishment-energy");

  gsap.set([punished, ...judges, energy], {
    autoAlpha: 0,
  });

  timeline
    .set(scenes[1], { autoAlpha: 1 })
    .to([punished, ...judges], {
      autoAlpha: 1,
      duration: 0.8,
    })
    .to(judges, {
      x: (index) => (index === 0 ? 70 : index === 1 ? -70 : 0),
      y: 40,
      duration: 1.5,
    })
    .fromTo(
      energy,
      { autoAlpha: 0, scale: 0.4 },
      {
        autoAlpha: 1,
        scale: 1.4,
        duration: 1,
      },
    )
    .to(punished, {
      y: 70,
      scaleY: 0.8,
      duration: 1,
    })
    .to([punished, ...judges, energy], {
      autoAlpha: 0,
      duration: 0.8,
    })
    .set(scenes[1], { autoAlpha: 0 });

  const face = section.querySelector(".goddess-face");
  const eye = section.querySelector(".goddess-eye");

  gsap.set(face, { autoAlpha: 0 });

  timeline
    .set(scenes[2], { autoAlpha: 1 })
    .fromTo(
      face,
      { autoAlpha: 0, scale: 0.7 },
      {
        autoAlpha: 1,
        scale: 1,
        duration: 1,
      },
    )
    .to(face, {
      scale: 4,
      duration: 3,
      ease: "power1.inOut",
    })
    .to(
      eye,
      {
        scale: 1.3,
        duration: 1,
      },
      "<",
    )
    .to(face, {
      autoAlpha: 0,
      duration: 0.8,
    })
    .set(scenes[2], { autoAlpha: 0 });

  const closingFace = section.querySelector(".goddess-face-closing");
  const topLid = section.querySelector(".eyelid-top");
  const bottomLid = section.querySelector(".eyelid-bottom");

  gsap.set(closingFace, { autoAlpha: 0 });
  gsap.set([topLid, bottomLid], { scaleY: 0 });

  timeline
    .set(scenes[3], { autoAlpha: 1 })
    .to(closingFace, {
      autoAlpha: 1,
      duration: 0.8,
    })
    .to(topLid, {
      scaleY: 1,
      duration: 2,
      ease: "none",
    })
    .to(
      bottomLid,
      {
        scaleY: 1,
        duration: 2,
        ease: "none",
      },
      "<",
    )
    .to(closingFace, {
      autoAlpha: 0,
      duration: 1,
    })
    .set(scenes[3], { autoAlpha: 0 });

  const darkness = section.querySelector(".darkness-overlay");

  timeline
    .to(scenes[4], { autoAlpha: 1, duration: 0.6 })
    .to(darkness, { opacity: 1, duration: 0.8, ease: "none" })
    .set(darkness, { opacity: 1 }, "+=0.8"); // Maintient le noir en fin de défilement.
}
