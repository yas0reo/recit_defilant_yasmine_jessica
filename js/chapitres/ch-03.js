// Chapitre 3 — Le cataclysme

export function createMedia(chapter) {
  return "";
}

export function animate(section, chapter) {
  gsap.from(section.querySelector("h2"), {
    opacity: 0,
    y: 100,
    duration: 1.5,
    ease: "power2.out",
  });
}
