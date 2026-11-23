export function animate(section) {
  const scene = section.querySelector(".cataclysm-scene");

  const moonScene = section.querySelector(".moon-scene");
  const moon = section.querySelector(".moon");
  const moonArt = moon?.querySelector(".moon-art");
  const crackedMoon = moon?.querySelector(".moon-cracked");
  const fragments = moon?.querySelectorAll(".moon-fragment");
  const moonShadow = moonScene?.querySelector(".moon-shadow");
  const moonLight = moonScene?.querySelector(".moon-light");
  const moonRedBackground = moonScene?.querySelector(".moon-red-background");

  const meteorScene = section.querySelector(".meteor-scene");
  const meteors = section.querySelectorAll(".meteor");
  const meteorFlash = section.querySelector(".meteor-flash");

  const lightningScene = section.querySelector(".lightning-scene");
  const lightnings = section.querySelectorAll(".lightning");
  const lightningFlash = section.querySelector(".lightning-flash");

  const fireScene = section.querySelector(".fire-scene");
  const fireWall = section.querySelector(".fire-wall");
  const fireGlow = section.querySelector(".fire-glow");

  if (
    !scene ||
    !moonScene ||
    !moon ||
    !moonArt ||
    !crackedMoon ||
    !fragments?.length ||
    !moonShadow ||
    !moonLight ||
    !moonRedBackground ||
    !meteorScene ||
    !meteors.length ||
    !meteorFlash ||
    !lightningScene ||
    !lightnings.length ||
    !lightningFlash ||
    !fireScene ||
    !fireWall ||
    !fireGlow
  )
    return;

  const moonCaption = moonScene.querySelector(".moon-caption");
  const breakCaption = moonScene.querySelector(".moon-break-caption");
  gsap.set(breakCaption, { autoAlpha: 0 });

  gsap.set(moonScene, { autoAlpha: 1 });
  gsap.set([meteorScene, lightningScene, fireScene], {
    autoAlpha: 0,
  });

  gsap.set([moonShadow, moonLight, moonRedBackground], { opacity: 0 });
  gsap.set(meteors, { opacity: 0 });
  gsap.set(lightnings, { opacity: 0 });
  gsap.set([meteorFlash, lightningFlash, fireGlow], { opacity: 0 });
  gsap.set(fireWall, {
    scaleY: 0,
    transformOrigin: "bottom center",
  });

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: scene,
      start: "top top",
      end: "+=480%",
      scrub: true,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  timeline
    .fromTo(
      moon,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1 },
    )
    .to(moonShadow, { opacity: 1, duration: 1 })
    .addLabel("redFade")
    .to(moonRedBackground, { opacity: 1, duration: 3, ease: "none" }, "redFade")
    .addLabel("moonBreak", "redFade+=1.5")
    .set(moonCaption, { autoAlpha: 0 }, "moonBreak")
    .set(breakCaption, { autoAlpha: 1 }, "moonBreak")
    .to([moonArt, moonShadow], { opacity: 0, duration: 0.8 }, "moonBreak")
    .to(crackedMoon, { opacity: 1, duration: 0.8 }, "moonBreak")
    .addLabel("moonShatters", "moonBreak+=1.5")
    .set(crackedMoon, { opacity: 0 }, "moonShatters")
    .set(fragments, { opacity: 1 }, "moonShatters")
    .to(fragments, {
      x: (i) => moon.clientWidth * [0.4, -0.45, -0.23, -0.35, 0.48, 0.27][i],
      y: (i) => moon.clientHeight * [0.5, -0.25, 0.55, 0.24, 0.3, -0.32][i],
      opacity: 0,
      duration: 3,
      ease: "power1.in",
    }, "moonShatters")
    .to(moonLight, { opacity: 1, duration: 4.5 }, "moonBreak");

  timeline
    .to(meteorScene, { autoAlpha: 1, duration: 0.7 })
    .set(moonScene, { autoAlpha: 0 });

  timeline
    .fromTo(
      meteors,
      { x: -250, y: -300, opacity: 0 },
      {
        x: () => Math.min(450, section.clientWidth * 0.35),
        y: () => Math.min(550, meteorScene.clientHeight * 0.6),
        opacity: 1,
        duration: 2,
        stagger: 0.2,
        ease: "power2.in",
      },
    )
    .to(meteors, {
      opacity: 0,
      duration: 0.4,
    })
    .to(meteorFlash, {
      opacity: 0.8,
      duration: 0.1,
    })
    .to(meteorFlash, {
      opacity: 0,
      duration: 0.3,
    });

  timeline
    .to(meteorScene, {
      autoAlpha: 0,
      duration: 0.7,
    })
    .to(
      lightningScene,
      {
        autoAlpha: 1,
        duration: 0.7,
      },
      "<",
    );

  lightnings.forEach((lightning) => {
    timeline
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

  timeline
    .to(lightningScene, {
      autoAlpha: 0,
      duration: 0.7,
    })
    .to(
      fireScene,
      {
        autoAlpha: 1,
        duration: 0.7,
      },
      "<",
    );

  timeline
    .to(fireWall, {
      scaleY: 1,
      duration: 3,
      ease: "none",
    })
    .to(
      fireGlow,
      {
        opacity: 1,
        duration: 2,
      },
      "<",
    )
    .to({}, { duration: 1 });
}
