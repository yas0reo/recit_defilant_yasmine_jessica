// CHAPITRE 3 — Mon ordre : titre, lune, données, cassure, météores, éclairs et feu.
// Le CSS place les images; ce fichier décide quand elles apparaissent au scroll.
import { revealCaption } from "../caption.js";

// main.js appelle animate avec la section HTML du chapitre.
// revealCaption vient du fichier commun : il fait monter les paragraphes un après l’autre.
export function animate(section) {
  initMoonData(section);
  // Je cherche les éléments seulement dans ce chapitre pour éviter de toucher aux autres.
  // querySelector prend le premier élément; querySelectorAll donne une liste.
  const scene = section.querySelector(".cataclysm-scene");

  const moonScene = section.querySelector(".moon-scene");
  const moon = section.querySelector(".moon");
  // Le ?. évite une erreur si moon est absent : la recherche renvoie alors undefined.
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
  const fireLayers = section.querySelectorAll(
    ".flames-layer, .flamesLayer, .flames-layers",
  );
  const fireGlow = section.querySelector(".fire-glow");

  // Sécurité : si une image ou une scène essentielle manque, je quitte la fonction.
  // fragments?.length et meteors.length vérifient aussi que les listes ne sont pas vides.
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
    !fireGlow
  )
    return;

  // État de départ : gsap.set applique tout de suite les valeurs, sans animation.
  // autoAlpha combine opacity et visibility; à 0, l’élément est aussi caché.
  const title = moonScene.querySelector(".chapter-title");
  const moonCaption = moonScene.querySelector(".moon-caption");
  gsap.set(moonCaption, { autoAlpha: 0 });
  const moonData = moonScene.querySelector(".moon-dataviz");
  gsap.set(moonData, { autoAlpha: 0 });
  // GSAP anime ce petit objet de 0 à 1 : je m’en sers pour faire monter le pourcentage.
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
    meteorFlash, lightningFlash,
  ], { opacity: 0 });
  gsap.set(fireGlow, { opacity: 0 });
  gsap.set(fireLayers, {
    opacity: 1,
    yPercent: 100,
    transformOrigin: "bottom center",
  });

  // La timeline regroupe les étapes dans l’ordre. Avec scrub, leur progression suit le scroll.
  // duration représente ici une part de la timeline, pas un délai fixe pendant la lecture.
  const timeline = gsap.timeline({
    scrollTrigger: {
      // ScrollTrigger surveille cette scène. top top = son haut rejoint le haut de l’écran.
      trigger: scene,
      start: "top top",
      // La séquence dure une distance de scroll de 9,6 hauteurs de la zone de défilement.
      end: "+=960%",
      scrub: true,
      // pin garde la scène à l’écran pendant la séquence; anticipatePin prépare le blocage.
      pin: true,
      anticipatePin: 1,
      // Au refresh (ex. redimensionnement), GSAP recalcule les valeurs données par des fonctions.
      invalidateOnRefresh: true,
    },
  });

  // Le titre disparaît avant le début du récit.
  if (title) timeline.to(title, { autoAlpha: 0, duration: 0.6 });

  // to anime vers une valeur; fromTo précise le départ ET l’arrivée.
  // Les .to({}, { duration: ... }) ajoutent du temps de lecture sans déplacer d’image.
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
    // onUpdate rafraîchit le nombre et la jauge à chaque mise à jour de cette animation.
    .to(moonDataProgress, {
      value: 1,
      duration: 2,
      ease: "none",
      onUpdate: () => renderMoonData(moonData, moonDataProgress.value),
    })
    .to({}, { duration: 3 })
    .to(moonData, { autoAlpha: 0, duration: 0.4 })
    // Un label est un repère nommé. moonBreak commence à mi-chemin du fondu rouge (1,5 sur 3).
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
    // i est l’index du fragment. Chaque valeur du tableau lui donne une direction différente.
    // Les déplacements dépendent de la taille réelle de la lune, donc suivent son format.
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

  // Je rends la nouvelle scène visible puis je cache la précédente.
  timeline
    .to(meteorScene, { autoAlpha: 1, duration: 0.7 })
    .set(moonScene, { autoAlpha: 0 })
    .add(revealCaption(meteorScene.querySelector(".cataclysm-caption")));

  // Les météores partent du haut gauche. stagger décale leur départ de 0,2 unité chacun.
  // power2.in accélère leur mouvement; Math.min limite la distance sur les grands écrans.
  timeline
    .fromTo(
      meteors,
      { x: -250, y: -300, opacity: 0 },
      {
        x: (i, meteor) =>
          meteorScene.clientWidth * 0.68 - meteor.offsetLeft - meteor.offsetWidth / 2,
        y: (i, meteor) =>
          meteorScene.clientHeight / 2 - meteor.offsetTop - meteor.offsetHeight / 2
          + Math.min(160, meteorScene.clientHeight * 0.56),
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

  // La boucle ajoute un éclair à la fois à la timeline.
  // "<" démarre avec l’animation précédente; "+=0.3" attend après sa fin.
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

  // Dernière scène : chaque couche monte depuis le bas avec un léger décalage.
  timeline
    .to(fireLayers, {
      yPercent: 0,
      duration: 3,
      stagger: 0.45,
      ease: "power2.out",
    })
    .to(fireGlow, { opacity: 1, duration: 2 }, "<")
    .add(revealCaption(fireScene.querySelector(".cataclysm-caption")), "<")
    .to({}, { duration: 1 });
}

// PARTIE API : indépendante de la timeline pour garder les données en mouvement réduit.
// Cette fonction est aussi appelée depuis main.js.
export function initMoonData(section) {
  const panel = section.querySelector(".moon-dataviz");
  if (!panel) return;
  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", () => {
    renderMoonData(panel, Number(panel.dataset.revealProgress || 0));
  });
  // IntersectionObserver attend que le chapitre approche de l’écran avant de charger les données.
  // rootMargin: 500px permet d’anticiper; disconnect arrête cet observateur après le déclenchement.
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

// async/await permet d’attendre la réponse réseau sans bloquer toute la page.
async function loadMoonData(panel) {
  // Relevé réel CycleCalcs conservé pour une panne de l’API.
  let percent = 36.9;
  let at = "2026-12-02T12:00:00Z";
  let offline = false;
  // AbortController coupe la requête après 8 secondes pour ne pas attendre indéfiniment.
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    // J’envoie la date actuelle en ISO; encodeURIComponent prépare sa valeur pour l’URL.
    const requestedAt = new Date().toISOString();
    const response = await fetch(
      "https://www.cyclecalcs.com/v2/moon?at=" +
      encodeURIComponent(requestedAt),
      { signal: controller.signal },
    );
    // fetch ne signale pas tout seul une réponse HTTP en erreur : je vérifie response.ok.
    if (!response.ok) throw new Error("CycleCalcs " + response.status);
    const data = await response.json();
    // Je lis le JSON reçu et je vérifie que le pourcentage est un nombre entre 0 et 100.
    const value = data.data?.phase?.illumination_percent;
    if (!Number.isFinite(value) || value < 0 || value > 100) {
      throw new Error("Illumination invalide");
    }
    percent = value;
    at = requestedAt;
    // Si le réseau ou les données échouent, je garde le relevé de secours et je l’indique.
  } catch {
    offline = true;
    // finally passe dans les deux cas : je supprime le minuteur devenu inutile.
  } finally {
    clearTimeout(timeout);
  }
  const date = new Intl.DateTimeFormat("fr-CA", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(at));
  // dataset garde la valeur sur l’élément HTML. textContent écrit du texte sans interpréter de HTML.
  panel.dataset.illumination = String(percent);
  renderMoonData(panel, Number(panel.dataset.revealProgress || 0));
  panel.querySelector(".moon-data-result").hidden = false;
  panel.querySelector(".moon-data-status").textContent =
    (offline ? "Relevé de secours — " : "") + date + " (UTC)";
}

// Je sépare l’affichage du chargement : les données peuvent arriver avant ou après l’animation.
function renderMoonData(panel, progress) {
  panel.dataset.revealProgress = String(progress);
  if (!panel.dataset.illumination) return;
  const percent = Number(panel.dataset.illumination);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // En mouvement réduit, le résultat est affiché directement; sinon il suit la progression de 0 à 1.
  const displayed = reduced ? percent : percent * progress;
  panel.querySelector(".moon-data-value").textContent =
    displayed.toLocaleString("fr-CA", { maximumFractionDigits: 1 }) + " %";
  panel.querySelector(".moon-data-meter").value = displayed;
}
