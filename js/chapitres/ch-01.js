// Chapitre 1
// test merge branch lol

export function createMedia(chapter) {
  return "";
}

export function animate(section) {
  const layers = [...section.querySelectorAll("[data-parallax-depth]")];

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
