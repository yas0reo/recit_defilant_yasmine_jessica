// Chapitre 1
// test merge branch lol

export function animateIntro() {
  const intro = document.querySelector(".intro");
  if (!intro) return;

  const scene = intro.querySelector(".intro-scene");
  const moon = intro.querySelector(".intro-moon");
  const bamboo = intro.querySelector(".intro-bamboo");
  const fishRight = intro.querySelector(".intro-fish-right");
  const fishLeft = intro.querySelector(".intro-fish-left");
  const title = intro.querySelector("h1");
  const textItems = [...intro.querySelectorAll(".intro-text")];

  if (!scene || !moon || !bamboo || !fishRight || !fishLeft || !title || textItems.length < 2) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  gsap.set(fishRight, { opacity: 0, y: -180 });
  gsap.set(fishLeft, { opacity: 0, y: 180 });
  gsap.set(textItems, { opacity: 0, y: 24 });

  gsap.timeline({
    scrollTrigger: {
      trigger: intro,
      start: "top top",
      end: "+=260%",
      scrub: true,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  })
    .to(title, { y: 80, autoAlpha: 0, ease: "none" }, 0)
    .to(fishRight, { opacity: 1, y: 0, ease: "none" }, 0.08)
    .to(fishLeft, { opacity: 1, y: 0, ease: "none" }, 0.08)
    .to(textItems[0], { opacity: 1, y: 0, ease: "none" }, 0.48)
    .to(textItems[1], { opacity: 1, y: 0, ease: "none" }, 0.66)
    .to([moon, bamboo], { yPercent: 3, ease: "none" }, 0.66);
}

export function createMedia(chapter) {
  return "";
}

export function animate(section) {
  const layers = [...section.querySelectorAll("[data-parallax-depth]")];
  const container = section.querySelector(".parallax-container");
  const textItems = section.querySelectorAll(
    ".royaume-texts p, .parallax-container > p",
  );

  if (container && textItems.length) {
    gsap.set(textItems, { autoAlpha: 0, y: 26 });

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "+=280%",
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

  if (
    !layers.length ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const moveX = layers.map((layer) =>
    gsap.quickTo(layer, "x", { duration: 0.6, ease: "power3.out" }),
  );
  const moveY = layers.map((layer) =>
    gsap.quickTo(layer, "y", { duration: 0.6, ease: "power3.out" }),
  );

  const reset = () => {
    moveX.forEach((move) => move(0));
    moveY.forEach((move) => move(0));
  };

  const onPointerMove = (event) => {
    if (event.pointerType === "touch") return;

    const bounds = section.getBoundingClientRect();
    const positionX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const positionY = (event.clientY - bounds.top) / bounds.height - 0.5;

    layers.forEach((layer, index) => {
      const depth = Number(layer.dataset.parallaxDepth);
      moveX[index](positionX * depth);
      moveY[index](positionY * depth);
    });
  };

  section.addEventListener("pointermove", onPointerMove);
  section.addEventListener("pointerleave", reset);
  return () => {
    section.removeEventListener("pointermove", onPointerMove);
    section.removeEventListener("pointerleave", reset);
  };
}
