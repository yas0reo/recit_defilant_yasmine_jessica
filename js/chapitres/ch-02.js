// Chapitre 2

export function createMedia(chapter) {
  return "";
}

export function animate(section) {
  const titleScreen = section.querySelector(".divine-title-screen");
  const content = section.querySelector(".divine-layout");
  const firstRow = content?.querySelector(".divine-row");
  const recolte = section.querySelector(".recolte");
  const vetements = section.querySelector(".vetements");

  if (!titleScreen || !content || !firstRow || !recolte || !vetements) return;

  gsap.set(content, { autoAlpha: 0 });

  gsap.timeline({
    scrollTrigger: {
      trigger: titleScreen,
      start: "top top",
      end: "+=100%",
      scrub: true,
      pin: titleScreen,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  })
    .to(titleScreen, { autoAlpha: 0, duration: 0.6 })
    .to(content, { autoAlpha: 1, duration: 0.6 }, "<");

  gsap.set(recolte, { autoAlpha: 0, x: 400 });
  gsap.set(vetements, { autoAlpha: 0, x: -420 });

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: firstRow,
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


