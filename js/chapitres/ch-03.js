export function animate(section) {
  initMoonData(section);
  const scene = section.querySelector(".cataclysm-scene");

  const moonScene = section.querySelector(".moon-scene");
  const moon = section.querySelector(".moon");
  const moonArt = moon?.querySelector(".moon-art");
  const crackedMoon = moon?.querySelector(".moon-cracked");
  const fragments = moon?.querySelectorAll(".moon-fragment");
  const moonShadow = moonScene?.querySelector(".moon-shadow");
  const moonLight = moonScene?.querySelector(".moon-light");
  const moonRedBackground = moonScene?.querySelector(".moon-red-background");

  const meteorScene = section.querySelector(".meteor-scene");
  const meteors = section.querySelectorAll(".meteor");
  const meteorFlash = section.querySelector(".meteor-flash");

  const lightningScene = section.querySelector(".lightning-scene");
  const lightnings = section.querySelectorAll(".lightning");
  const lightningFlash = section.querySelector(".lightning-flash");

  const fireScene = section.querySelector(".fire-scene");
  const fireWall = section.querySelector(".fire-wall");
  const fireGlow = section.querySelector(".fire-glow");

  if (
    !scene ||
    !moonScene ||
    !moon ||
    !moonArt ||
    !crackedMoon ||
    !fragments?.length ||
    !moonShadow ||
    !moonLight ||
    !moonRedBackground ||
    !meteorScene ||
    !meteors.length ||
    !meteorFlash ||
    !lightningScene ||
    !lightnings.length ||
    !lightningFlash ||
    !fireScene ||
    !fireWall ||
    !fireGlow
  )
    return;

  const title = moonScene.querySelector(".chapter-title");
  const moonCaption = moonScene.querySelector(".moon-caption");
  gsap.set(moonCaption, { autoAlpha: 0 });
  const moonData = moonScene.querySelector(".moon-dataviz");
  gsap.set(moonData, { autoAlpha: 0 });
  const moonDataProgress = { value: 0 };
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const breakCaption = moonScene.querySelector(".moon-break-caption");
  gsap.set(breakCaption, { autoAlpha: 0 });

  gsap.set(moonScene, { autoAlpha: 1 });
  gsap.set([meteorScene, lightningScene, fireScene], {
    autoAlpha: 0,
  });

  gsap.set([
    moonShadow, moonLight, moonRedBackground,
    ...meteors, ...lightnings,
    meteorFlash, lightningFlash, fireGlow,
  ], { opacity: 0 });
  gsap.set(fireWall, {
    scaleY: 0,
    transformOrigin: "bottom center",
  });

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: scene,
      start: "top top",
      end: "+=960%",
      scrub: true,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  if (title) timeline.to(title, { autoAlpha: 0, duration: 0.6 });

  timeline
    .set(moonCaption, { autoAlpha: 1 })
    .add(revealCaption(moonCaption))
    .fromTo(
      moon,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1 },
    )
    .to({}, { duration: 0.8 })
    .to(moonCaption, { autoAlpha: 0, duration: 0.3 })
    .to(moonShadow, { opacity: 1, duration: 1 })
    .fromTo(
      moonData,
      {
        autoAlpha: 0,
        x: reducedMotion ? 0 : -24,
        scale: reducedMotion ? 1 : 0.96,
      },
      { autoAlpha: 1, x: 0, scale: 1, duration: 0.4 },
    )
    .to(moonDataProgress, {
      value: 1,
      duration: 2,
      ease: "none",
      onUpdate: () => renderMoonData(moonData, moonDataProgress.value),
    })
    .to({}, { duration: 3 })
    .to(moonData, { autoAlpha: 0, duration: 0.4 })
    .addLabel("redFade")
    .to(moonRedBackground, { opacity: 1, duration: 3, ease: "none" }, "redFade")
    .addLabel("moonBreak", "redFade+=1.5")
    .set(breakCaption, { autoAlpha: 1 }, "moonBreak")
    .add(revealCaption(breakCaption), "moonBreak")
    .to([moonArt, moonShadow], { opacity: 0, duration: 0.8 }, "moonBreak")
    .to(crackedMoon, { opacity: 1, duration: 0.8 }, "moonBreak")
    .addLabel("moonShatters", "moonBreak+=1.5")
    .set(crackedMoon, { opacity: 0 }, "moonShatters")
    .set(fragments, { opacity: 1 }, "moonShatters")
    .to(
      fragments,
      {
        x: (i) =>
          moon.clientWidth * [0.4, -0.45, -0.23, -0.35, 0.48, 0.27, 0.12][i],
        y: (i) =>
          moon.clientHeight * [0.5, -0.25, 0.55, 0.24, 0.3, -0.32, 0.65][i],
        opacity: 0,
        duration: 3,
        ease: "power1.in",
      },
      "moonShatters",
    )
    .to(moonLight, { opacity: 1, duration: 4.5 }, "moonBreak");

  timeline
    .to(meteorScene, { autoAlpha: 1, duration: 0.7 })
    .set(moonScene, { autoAlpha: 0 })
    .add(revealCaption(meteorScene.querySelector(".cataclysm-caption")));

  timeline
    .fromTo(
      meteors,
      { x: -250, y: -300, opacity: 0 },
      {
        x: () => Math.min(450, section.clientWidth * 0.35),
        y: () => Math.min(550, meteorScene.clientHeight * 0.6),
        opacity: 1,
        duration: 2,
        stagger: 0.2,
        ease: "power2.in",
      },
    )
    .to(meteors, {
      opacity: 0,
      duration: 0.4,
    })
    .to(meteorFlash, {
      opacity: 0.8,
      duration: 0.1,
    })
    .to(meteorFlash, {
      opacity: 0,
      duration: 0.3,
    });

  timeline
    .to(meteorScene, {
      autoAlpha: 0,
      duration: 0.7,
    })
    .to(
      lightningScene,
      {
        autoAlpha: 1,
        duration: 0.7,
      },
      "<",
    );

  lightnings.forEach((lightning) => {
    timeline
      .to(lightning, { opacity: 1, duration: 0.5 })
      .to(lightningFlash, { opacity: 0.25, duration: 0.5 }, "<")
      .to(lightning, { opacity: 0, duration: 0.75 }, "+=0.3")
      .to(lightningFlash, { opacity: 0, duration: 0.75 }, "<");
  });
  timeline.to({}, { duration: 1.5 });

  timeline
    .to(lightningScene, {
      autoAlpha: 0,
      duration: 0.7,
    })
    .to(
      fireScene,
      {
        autoAlpha: 1,
        duration: 0.7,
      },
      "<",
    );

  timeline
    .to(fireWall, {
      scaleY: 1,
      duration: 3,
      ease: "none",
    })
    .to(
      fireGlow,
      {
        opacity: 1,
        duration: 2,
      },
      "<",
    )
    .add(revealCaption(fireScene.querySelector(".cataclysm-caption")), "<")
    .to({}, { duration: 1 });
}

function initMoonData(section) {
  const panel = section.querySelector(".moon-dataviz");
  if (!panel) return;
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      loadMoonData(panel);
    },
    { rootMargin: "500px" },
  );
  observer.observe(section);
}

async function loadMoonData(panel) {
  // Relevé réel CycleCalcs conservé pour une panne de l’API.
  let percent = 36.9;
  let at = "2026-12-02T12:00:00Z";
  let offline = false;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const requestedAt = new Date().toISOString();
    const response = await fetch(
      "https://www.cyclecalcs.com/v2/moon?at=" +
        encodeURIComponent(requestedAt),
      { signal: controller.signal },
    );
    if (!response.ok) throw new Error("CycleCalcs " + response.status);
    const data = await response.json();
    const value = data.data?.phase?.illumination_percent;
    if (!Number.isFinite(value) || value < 0 || value > 100) {
      throw new Error("Illumination invalide");
    }
    percent = value;
    at = requestedAt;
  } catch {
    offline = true;
  } finally {
    clearTimeout(timeout);
  }
  const date = new Intl.DateTimeFormat("fr-CA", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(at));
  panel.dataset.illumination = String(percent);
  renderMoonData(panel, Number(panel.dataset.revealProgress || 0));
  panel.querySelector(".moon-data-result").hidden = false;
  panel.querySelector(".moon-data-status").textContent =
    (offline ? "Relevé de secours — " : "") + date + " (UTC)";
}

function renderMoonData(panel, progress) {
  panel.dataset.revealProgress = String(progress);
  if (!panel.dataset.illumination) return;
  const percent = Number(panel.dataset.illumination);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const displayed = reduced ? percent : percent * progress;
  panel.querySelector(".moon-data-value").textContent =
    displayed.toLocaleString("fr-CA", { maximumFractionDigits: 1 }) + " %";
  panel.querySelector(".moon-data-meter").value = displayed;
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
