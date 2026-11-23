export function animate(section) {
  const stage = section.querySelector(".refuge-stage");
  const title = stage?.querySelector(".chapter-title");
  const captions = stage?.querySelectorAll(".refuge-caption");
  const goddess = stage?.querySelector(".goddess-guide-image");
  if (!title || captions.length !== 2 || !goddess) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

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
    .fromTo(stage.querySelectorAll(".refuge-landscape"),
      { xPercent: 0 }, { xPercent: -50 }, "sceneChange")
    .fromTo(goddess, { x: () => stage.clientWidth }, { x: 0 }, "sceneChange")
    .to(captions[0], { autoAlpha: 0, duration: 0.2 }, "sceneChange+=0.3")
    .to(captions[1], { autoAlpha: 1, duration: 0.2 }, "sceneChange+=0.5");
}
