// Chapitre 2

export function createMedia(chapter) {
  return "";
}

export function animate(section) {
  const recolte = section.querySelector(".recolte");
  const vetements = section.querySelector(".vetements");

  if (!recolte || !vetements) return;

  gsap.set(recolte, { autoAlpha: 0, x: 400 });
  gsap.set(vetements, { autoAlpha: 0, x: -420 });

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top bottom",
      end: "bottom 45%",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });

  timeline
    .to(recolte, {
      autoAlpha: 1,
      x: 0,
      duration: 1,
      ease: "power3.out",
    })
    .to(
      vetements,
      {
        autoAlpha: 1,
        x: 0,
        duration: 1,
        ease: "power3.out",
      },
      "<0.2",
    );
}


