export function animate(section) {
  const container = section.querySelector(".horizontal-container");
  const track = section.querySelector(".horizontal-track");

  const scene1 = section.querySelector(".refuge-scene-1");
  const scene2 = section.querySelector(".refuge-scene-2");

  if (!container || !track || !scene1 || !scene2) return;

  const landscape = section.querySelectorAll(".clouds-track, .ground-track");

  // =====================================
  // DÉFILEMENT HORIZONTAL PRINCIPAL
  // =====================================

  const horizontalScroll = gsap.to(track, {
    x: () => -(track.scrollWidth - container.clientWidth),
    ease: "none",
    scrollTrigger: {
      trigger: container,
      start: "top top",
      end: () => "+=" + (track.scrollWidth - container.clientWidth),
      scrub: true,
      pin: true,
      invalidateOnRefresh: true,
      markers: false,
    },
  });

  // =====================================
  // DÉCOR COMMUN — SCÈNES 1 ET 2
  // =====================================

  const landscapeTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      start: "top top",
      end: () => "+=" + (track.scrollWidth - container.clientWidth),
      scrub: true,
      invalidateOnRefresh: true,
      markers: false,
    },
  });

  if (landscape.length) {
    landscapeTimeline.fromTo(
      landscape,
      { x: 0 },
      {
        x: () => -window.innerWidth,
        ease: "none",
        duration: 1,
      },
      0,
    );
  }

  // =====================================
  // SCÈNE 2 — LA DÉESSE MONTRE LE CHEMIN
  // =====================================

  const goddessPointer = scene2.querySelector(".goddess-guide-image");

  const timeline2 = gsap.timeline({
    scrollTrigger: {
      trigger: scene2,
      containerAnimation: horizontalScroll,
      start: "left 100%",
      end: "left 0%",
      scrub: true,
      invalidateOnRefresh: true,
      markers: false,
    },
  });

  // La déesse avance vers la droite
  if (goddessPointer) {
    timeline2.fromTo(
      goddessPointer,
      { x: 0 },
      {
        x: () => window.innerWidth * 0.25,
        duration: 3,
        ease: "none",
      },
      0,
    );
  }
}
