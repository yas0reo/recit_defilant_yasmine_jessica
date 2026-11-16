export function animate(section) {
  const scene = section.querySelector(".cataclysm-scene");

  const moonScene = section.querySelector(".moon-scene");
  const moon = section.querySelector(".moon");
  const crack = section.querySelector(".moon-crack");
  const fragments = section.querySelectorAll(".moon-fragment");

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
    !crack ||
    !fragments.length ||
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

  gsap.set(moonScene, { autoAlpha: 1 });
  gsap.set([meteorScene, lightningScene, fireScene], {
    autoAlpha: 0,
  });

  gsap.set(crack, { scaleY: 0, opacity: 0 });
  gsap.set(fragments, { opacity: 0, x: 0, y: 0, rotation: 0 });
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
      end: "+=400%",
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
    .to(crack, {
      scaleY: 1,
      opacity: 1,
      duration: 1,
    })
    .to(fragments, {
      opacity: 1,
      y: 180,
      x: (i) => (i - 1) * 90,
      rotation: (i) => (i - 1) * 35,
      duration: 1.5,
      stagger: 0.2,
    });

  timeline
    .to(moonScene, {
      autoAlpha: 0,
      duration: 0.7,
    })
    .to(
      meteorScene,
      {
        autoAlpha: 1,
        duration: 0.7,
      },
      "<",
    );

  timeline
    .fromTo(
      meteors,
      { x: -250, y: -300, opacity: 0 },
      {
        x: 450,
        y: 550,
        opacity: 1,
        duration: 2,
        stagger: 0.25,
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
