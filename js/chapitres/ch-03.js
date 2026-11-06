// Chapitre 3 — Le cataclysme
// Animation GSAP — La lune brisée

export function createMedia(chapter) {
  return "";
}

export function animate(section, chapter) {
  const moon = section.querySelector(".moon");
  const crack = section.querySelector(".moon-crack");
  const fragments = section.querySelectorAll(".moon-fragment");

  if (!moon || !crack || fragments.length === 0) return;

  // Animation au chargement
  gsap.from(moon, {
    opacity: 0,
    scale: 0.7,
    duration: 1.5,
    ease: "power2.out",
  });

  // Animation liée au défilement
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: section.querySelector(".moon-scene"),
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      markers: true,
    },
  });

  timeline
    // Apparition de la fissure
    .fromTo(
      crack,
      { scaleY: 0, opacity: 0 },
      { scaleY: 1, opacity: 1, duration: 1 },
    )

    // Chute des fragments
    .fromTo(
      fragments,
      { opacity: 0, y: 0, x: 0, rotation: 0 },
      {
        opacity: 1,
        y: 180,
        x: (index) => (index - 1) * 90,
        rotation: (index) => (index - 1) * 35,
        duration: 1.5,
        stagger: 0.2,
      },
    );
}
