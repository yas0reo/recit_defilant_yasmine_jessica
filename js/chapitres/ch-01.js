// Chapitre 1
// test merge branch lol

export function animateIntro() {
  const intro = document.querySelector(".intro");
  if (!intro) return;

  const moon = intro.querySelector(".intro-moon");
  const bamboo = intro.querySelector(".intro-bamboo");
  const title = intro.querySelector("h1");
  if (!moon || !bamboo || !title) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  gsap.timeline({
    scrollTrigger: {
      trigger: intro,
      start: "top top",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  })
    .to(moon, { yPercent: 18, scale: 1.08, ease: "none" }, 0)
    .to(bamboo, { yPercent: 8, scale: 1.12, ease: "none" }, 0)
    .to(title, { y: 80, autoAlpha: 0.85, ease: "none" }, 0);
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

  section.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;

    const bounds = section.getBoundingClientRect();
    const positionX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const positionY = (event.clientY - bounds.top) / bounds.height - 0.5;

    layers.forEach((layer, index) => {
      const depth = Number(layer.dataset.parallaxDepth);
      moveX[index](positionX * depth);
      moveY[index](positionY * depth);
    });
  });

  section.addEventListener("pointerleave", reset);
}
