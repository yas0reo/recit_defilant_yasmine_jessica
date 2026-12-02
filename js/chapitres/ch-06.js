export function createMedia(chapter) {
  return "";
}

export function animate(section) {
  const stage = section.querySelector(".silence-stage");
  const title = section.querySelector(".chapitre-section");
  const trapped = section.querySelector(".trapped");
  const chains = section.querySelector(".chains");
  const trappedText = section.querySelector(".trapped-text");
  const scene2 = section.nextElementSibling;
  const triste = scene2?.querySelector(".triste");
  const scene2Texts = scene2?.querySelectorAll(".scene2-text p");

  if (
    !stage ||
    !title ||
    !trapped ||
    !chains ||
    !trappedText ||
    !scene2?.classList.contains("scene2") ||
    !triste ||
    !scene2Texts?.length
  ) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  gsap.set([trapped, chains, trappedText], { autoAlpha: 0 });

  gsap.timeline({
    scrollTrigger: {
      trigger: stage,
      start: "top top",
      end: "+=400%",
      scrub: true,
      pin: stage,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  })
    .to(title, { autoAlpha: 0, duration: 0.8 })
    .to(trapped, { autoAlpha: 1, duration: 1 })
    .to(trappedText, { autoAlpha: 1, duration: 0.6 }, "<")
    .to(chains, { autoAlpha: 1, duration: 1 })
    .to(stage, { autoAlpha: 0, duration: 0.8 });

  gsap.timeline({
    scrollTrigger: {
      trigger: scene2,
      start: "top 85%",
      end: "bottom 20%",
      scrub: true,
      invalidateOnRefresh: true,
    },
  })
    .fromTo(
      triste,
      { autoAlpha: 0, scale: 4 },
      { autoAlpha: 1, scale: 2, duration: 2, ease: "none" },
    );

  gsap.timeline({
    scrollTrigger: {
      trigger: scene2,
      start: "top top",
      end: "+=500%",
      scrub: true,
      pin: scene2,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  }).fromTo(
    scene2Texts,
    { autoAlpha: 0, y: 10 },
    { autoAlpha: 1, y: 0, duration: 2, stagger: 2, ease: "none" },
  );
}
