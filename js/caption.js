// Les paragraphes apparaissent dans l’ordre, comme dans les premiers chapitres.
export function revealCaption(caption, { duration = 0.7, stagger = 0.9, hold = 0.7 } = {}) {
  const paragraphs = caption?.querySelectorAll("p") ?? [];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return gsap.timeline()
    .fromTo(paragraphs,
      { autoAlpha: 0, y: reduced ? 0 : 28 },
      {
        autoAlpha: 1,
        y: 0,
        duration,
        stagger,
        ease: "power2.out",
      })
    .to({}, { duration: hold });
}
