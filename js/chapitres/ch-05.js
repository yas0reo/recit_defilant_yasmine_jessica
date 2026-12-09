import { revealCaption } from "../caption.js";

export function animate(section) {
  const track = section.querySelector(".punishment-main-scene");
  const stars = section.querySelector(".punishment-stars");
  const angryStar = stars?.querySelector(".punishment-star-angry");
  const portrait = section.querySelector(".punishment-portrait");
  const tearStart = section.querySelector(".punishment-tear-start");
  const tears = section.querySelector(".punishment-tears");
  const drop = section.querySelector(".punishment-drop");
  const darkness = section.querySelector(".darkness-overlay");
  if (!track || !stars || !angryStar || !portrait || !tearStart || !tears || !drop || !darkness) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  gsap.set(angryStar, {
    transformOrigin: "58% 34%",
    filter: "drop-shadow(0px 0px 0px rgba(220, 35, 45, 0))",
  });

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
  const readingPace = { duration: 1, stagger: 3, hold: 1.5 };
  const divineReading = revealCaption(captions[0], readingPace);
  if (character) {
    // La déesse entre avec le deuxième paragraphe.
    divineReading.fromTo(character,
      { autoAlpha: 0, y: 60 },
      { autoAlpha: 1, y: 0, duration: 1 },
      readingPace.stagger);
  }
  gsap.set([tearStart, tears, drop], { autoAlpha: 0 });
  const eyeReading = revealCaption(captions[1], readingPace);
  const tearAnimation = gsap.timeline()
    .to(tearStart, { autoAlpha: 1, duration: 1 })
    .to(tearStart, { autoAlpha: 0, duration: 0.3 })
    .to(tears, { autoAlpha: 1, duration: 0.3 }, "<");
  eyeReading.add(tearAnimation, readingPace.stagger);

  timeline
    .set(captions[0], { autoAlpha: 1 })
    .addLabel("divinesAppear")
    .fromTo(stars.querySelectorAll(".punishment-star"),
      { autoAlpha: 0, y: -60, scale: 0.85 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 1.2, stagger: 0.3 },
      "divinesAppear")
    .add(divineReading, "divinesAppear")
    .to(angryStar, {
      scale: 1.3,
      filter: "drop-shadow(0px 0px 24px rgba(220, 35, 45, 0.95))",
      duration: 1.5,
      ease: "power1.inOut",
    }, "divinesAppear+=" + readingPace.stagger * 2)
    .addLabel("divinesRead", "divinesAppear+=" + divineReading.duration())
    .to({}, { duration: 1.5 }, "divinesRead")
    .to(stars, { scale: 1.15, duration: 1.5 })
    .to(stars, { autoAlpha: 0, duration: 0.8 })
    .to(portrait, { autoAlpha: 1, duration: 0.8 }, "<")
    .set(captions[0], { autoAlpha: 0 })
    .set(captions[1], { autoAlpha: 1 })
    .add(eyeReading)
    .to({}, { duration: 2 })
    .set(captions[1], { autoAlpha: 0 })
    .set(captions[2], { autoAlpha: 1 })
    .addLabel("tearFalls")
    .add(revealCaption(captions[2], readingPace), "tearFalls")
    .to(tears, { autoAlpha: 0, duration: 0.3 }, "tearFalls")
    .to(tearStart, { autoAlpha: 1, duration: 0.3 }, "tearFalls")
    .fromTo(drop, { autoAlpha: 1, y: 0 },
      {
        autoAlpha: 0,
        y: () => portrait.clientHeight * 0.45,
        duration: 1.5,
        ease: "power1.in",
        immediateRender: false,
      }, "tearFalls")
    .addLabel("condemnationRead", "tearFalls+=3")
    .to({}, { duration: 0.7 }, "condemnationRead")
    .to({}, { duration: 2 })
    .set(captions[2], { autoAlpha: 0 })
    .set(captions[3], { autoAlpha: 1 })
    .addLabel("darknessBegins")
    .add(revealCaption(captions[3], readingPace), "darknessBegins")
    .to(darkness, { autoAlpha: 1, duration: 1.5 }, "darknessBegins+=" + readingPace.duration / 2)
    .to({}, { duration: 0.8 });
}

// Les paragraphes apparaissent dans l’ordre, comme dans les premiers chapitres.
function revealCaption(caption, { duration = 0.7, stagger = 0.9, hold = 0.7 } = {}) {
  const paragraphs = caption?.querySelectorAll("p") ?? [];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return gsap.timeline()
    .fromTo(paragraphs,
      { opacity: 0, y: reduced ? 0 : 28 },
      {
        opacity: 1,
        y: 0,
        duration,
        stagger,
        ease: "power2.out",
      })
    .to({}, { duration: hold });
}
