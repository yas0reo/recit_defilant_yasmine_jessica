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
  const goddessScene = section.querySelector(".godess-scene");
  const goddess = section.querySelector(".divine-goddess-layer");
  const goddessText = section.querySelector(".godess-texts");
  const goddessParagraphs = goddessText?.querySelectorAll("p") ?? [];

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

  gsap.set(content, { autoAlpha: 0 });

  gsap.timeline({
    scrollTrigger: {
      trigger: firstRow,
      start: "top bottom",
      end: "bottom 45%",
      scrub: true,
      invalidateOnRefresh: true,
    },
  })
    .to(titleScreen, { autoAlpha: 0, duration: 0.6 })
    .to(content, { autoAlpha: 1, duration: 0.6 }, "<");

  gsap.set(recolte, { autoAlpha: 0, x: 400 });
  gsap.set(vetements, { autoAlpha: 0, x: -420 });

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.to([recolte, vetements], {
      rotation: 360,
      duration: 48,
      ease: "none",
      repeat: -1,
      transformOrigin: "50% 50%",
    });
  }

  [...content.querySelectorAll(".divine-row")].forEach((row) => {
    const image = row.querySelector("img");
    if (!image) return;

    gsap.timeline({
      scrollTrigger: {
        trigger: row,
        start: "top bottom",
        end: "bottom 15%",
        scrub: 1.5,
        invalidateOnRefresh: true,
      },
    }).to(image, {
      autoAlpha: 1,
      x: 0,
      duration: 1,
      ease: "power3.out",
    });
  });

  if (goddessScene && goddessLayers.length && goddessParagraphs.length) {
    gsap.set(goddessLayers, { autoAlpha: 0, yPercent: 5, scale: 1.04 });
    gsap.set(goddessParagraphs, { autoAlpha: 0, y: 35 });

    const goddessTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: goddessScene,
        start: "top 75%",
        end: "bottom 10%",
        scrub: 1.5,
        invalidateOnRefresh: true,
      },
    });

    goddessTimeline
      .to(goddessLayers, {
        autoAlpha: 1,
        yPercent: 0,
        scale: 1,
        duration: 0.7,
        stagger: 0.4,
        ease: "power2.out",
      })
      .to(
        goddessParagraphs[0],
        { autoAlpha: 1, y: 0, duration: 0.8, ease: "power2.out" },
        ">0.15",
      )
      .to(
        goddessParagraphs[1],
        { autoAlpha: 1, y: 0, duration: 0.8, ease: "power2.out" },
        ">0.15",
      );

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const moveX = goddessLayers.map((layer) =>
        gsap.quickTo(layer, "x", { duration: 0.6, ease: "power3.out" }),
      );
      const moveY = goddessLayers.map((layer) =>
        gsap.quickTo(layer, "y", { duration: 0.6, ease: "power3.out" }),
      );
      const reset = () => {
        moveX.forEach((move) => move(0));
        moveY.forEach((move) => move(0));
      };

      goddessScene.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return;

        const bounds = goddessScene.getBoundingClientRect();
        const positionX = (event.clientX - bounds.left) / bounds.width - 0.5;
        const positionY = (event.clientY - bounds.top) / bounds.height - 0.5;

        goddessLayers.forEach((layer, index) => {
          const depth = Number(layer.dataset.parallaxDepth);
          moveX[index](positionX * depth);
          moveY[index](positionY * depth);
        });
      });
      goddessScene.addEventListener("pointerleave", reset);
    }
  }
}
