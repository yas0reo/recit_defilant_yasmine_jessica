import { revealCaption } from "../caption.js";

export function animate(section) {
  const stage = section.querySelector(".refuge-stage");
  const title = stage?.querySelector(".chapter-title");
  const captions = stage?.querySelectorAll(".refuge-caption");
  const goddess = stage?.querySelector(".goddess-guide-image");
  const landscape = stage?.querySelectorAll(".refuge-landscape");
  if (!title || captions.length !== 2 || !goddess) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  gsap.set(goddess, { autoAlpha: 0, xPercent: 0, x: () => -(goddess.offsetLeft + goddess.offsetWidth), y: 0 });
  gsap.set(captions, { autoAlpha: 0 });

  const reading = gsap.timeline()
    .to(captions[0], { autoAlpha: 1, duration: 0.2 })
    .add(revealCaption(captions[0]))
    .to({}, { duration: 2 })
    .to(captions[0], { autoAlpha: 0, duration: 0.3 })
    .to(captions[1], { autoAlpha: 1, duration: 0.2 })
    .add(revealCaption(captions[1]))
    .to({}, { duration: 2 });

  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: stage,
      start: "top top",
      end: () => `+=${stage.clientHeight * 8}`,
      scrub: true,
      pin: true,
      invalidateOnRefresh: true,
    },
  });

  timeline
    .to(title, { autoAlpha: 0, duration: 0.6 })
    .to(goddess, { autoAlpha: 1, x: 0, duration: 1 }, "<")
    .addLabel("walk")
    .add(reading, "walk")
    .to(goddess, { xPercent: 12, duration: reading.duration() }, "walk")
    .fromTo(landscape,
      { xPercent: 0 },
      { xPercent: -50, duration: reading.duration() },
      "walk");
}
