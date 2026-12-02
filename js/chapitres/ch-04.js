export function animate(section) {
  const stage = section.querySelector(".refuge-stage");
  const title = stage?.querySelector(".chapter-title");
  const captions = stage?.querySelectorAll(".refuge-caption");
  const goddess = stage?.querySelector(".goddess-guide-image");
  const clouds = stage?.querySelectorAll(".refuge-clouds");
  const ground = stage?.querySelectorAll(".refuge-ground");
  if (!title || captions.length !== 2) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  if (goddess) {
    gsap.set(goddess, { x: 0 });
  }

  gsap.set(captions, { autoAlpha: 0 });
  const timeline = gsap.timeline({
    defaults: { duration: 1, ease: "none" },
    scrollTrigger: {
      trigger: stage,
      start: "top top",
      end: () => `+=${stage.clientHeight}`,
      scrub: true,
      pin: true,
      invalidateOnRefresh: true,
    },
  });

  timeline
    .to(title, { autoAlpha: 0, duration: 0.4 })
    .to(captions[0], { autoAlpha: 1, duration: 0.2 })
    .addLabel("sceneChange")
    .fromTo(clouds,
      { xPercent: 0 }, { xPercent: -50, duration: 1.2 }, "sceneChange")
    .fromTo(ground,
      { xPercent: 0 }, { xPercent: -50, duration: 1 }, "sceneChange+=0.35")
    .to(goddess, { xPercent: 12, duration: 1 }, "sceneChange")
    .to(captions[0], { autoAlpha: 0, duration: 0.2 }, "sceneChange+=0.3")
    .to(captions[1], { autoAlpha: 1, duration: 0.2 }, "sceneChange+=0.5");
}
