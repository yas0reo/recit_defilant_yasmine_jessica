export function animate(section) {
<<<<<<< HEAD
  const stage = section.querySelector(".refuge-stage");
  const title = stage?.querySelector(".chapter-title");
  const firstCaption = stage?.querySelector(".refuge-scene-1 .refuge-caption");
  const secondCaption = stage?.querySelector(".refuge-scene-2 .refuge-caption");
  const goddess = stage?.querySelector(".goddess-guide-image");

  if (!firstCaption || !secondCaption || !goddess) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const landscape = stage.querySelectorAll(".refuge-landscape");
  stage.classList.add("is-pinned");

  const transition = gsap.timeline({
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

  gsap.set(firstCaption, { autoAlpha: 0 });
  if (title) transition.to(title, { autoAlpha: 0, duration: 0.4 });

  transition
    .to(firstCaption, { autoAlpha: 1, duration: 0.2 })
    .addLabel("sceneChange")
    .fromTo(landscape, { xPercent: 0 }, { xPercent: -50 }, "sceneChange")
    .fromTo(goddess, { x: () => stage.clientWidth }, { x: 0 }, "sceneChange")
    .to(firstCaption, { autoAlpha: 0, duration: 0.2 }, "sceneChange+=0.3")
    .fromTo(secondCaption, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, "sceneChange+=0.5");
=======
	return section;
>>>>>>> origin/main
}
