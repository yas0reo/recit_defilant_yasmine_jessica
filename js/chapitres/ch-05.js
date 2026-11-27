export function animate(section) {
  const track = section.querySelector(".punishment-main-scene");
  const stars = section.querySelector(".punishment-stars");
  const portrait = section.querySelector(".punishment-portrait");
  const tearStart = section.querySelector(".punishment-tear-start");
  const tears = section.querySelector(".punishment-tears");
  const drop = section.querySelector(".punishment-drop");
  const darkness = section.querySelector(".darkness-overlay");
  if (!track || !stars || !portrait || !tearStart || !tears || !drop || !darkness) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const captions = section.querySelectorAll(".punishment-caption");
  gsap.set(captions, { autoAlpha: 0 });

  const title = stars.querySelector(".chapter-title");
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });

  const character = stars.querySelector(".punishment-character");
  if (character) gsap.set(character, { autoAlpha: 0 });
  if (title) timeline.to(title, { autoAlpha: 0, duration: 0.6 });
  timeline.set(captions[0], { autoAlpha: 1 });
  if (character) {
    timeline.fromTo(character, { autoAlpha: 0, y: 60 },
      { autoAlpha: 1, y: 0, duration: 1 });
  }
  timeline
    .fromTo(stars.querySelectorAll(".punishment-star"),
      { autoAlpha: 0, y: -60, scale: 0.85 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 1.2, stagger: 0.3 })
    .to(stars, { scale: 1.15, duration: 1.5 })
    .to(stars, { autoAlpha: 0, duration: 0.8 })
    .to(portrait, { autoAlpha: 1, duration: 0.8 }, "<")
    .set(captions[0], { autoAlpha: 0 })
    .set(captions[1], { autoAlpha: 1 })
    .fromTo(portrait, { scale: 1 }, { scale: 1.2, duration: 2 })
    .to(tearStart, { autoAlpha: 1, duration: 1 })
    .to(tearStart, { autoAlpha: 0, duration: 0.3 })
    .to(tears, { autoAlpha: 1, duration: 0.3 }, "<")
    .to(tears, { autoAlpha: 0, duration: 0.3 }, "+=0.8")
    .to(tearStart, { autoAlpha: 1, duration: 0.3 }, "<")
    .fromTo(drop, { autoAlpha: 1, y: 0 },
      { autoAlpha: 0, y: () => portrait.clientHeight * 0.45, duration: 1.5, ease: "power1.in" }, "<")
    .set(captions[1], { autoAlpha: 0 })
    .set(captions[2], { autoAlpha: 1 })
    .to(darkness, { autoAlpha: 1, duration: 1.5 })
    .to({}, { duration: 0.8 });
}
