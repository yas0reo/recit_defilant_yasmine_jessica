export function createProgressBar() {
  return Vue.createApp({
    data() {
      return { progress: 0 };
    },
 
    methods: {
      // Calcule la progression du défilement de la page.
      updateProgress() {
        const max = document.documentElement.scrollHeight - window.innerHeight; // scrollHeight = hauteur totale de la page. / innerHeight = hauteur visible de la fenêtre.
        this.progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0; // empêche la progression de dépasser 100 %. / Math.max(0, ...) empêche la progression de devenir négative.
      },
    },
 
    mounted() {
      this.updateProgress();
      window.addEventListener("scroll", this.updateProgress, { passive: true });
      window.addEventListener("resize", this.updateProgress); // Recalcule la progression lorsque la taille de la fenêtre change.
      window.addEventListener("load", this.updateProgress);
      ScrollTrigger.addEventListener("refresh", this.updateProgress);
    },
 
    beforeUnmount() {
      window.removeEventListener("scroll", this.updateProgress);
      window.removeEventListener("resize", this.updateProgress);
      window.removeEventListener("load", this.updateProgress);
      ScrollTrigger.removeEventListener("refresh", this.updateProgress);
    },
  }).mount("#barre-progression");
}