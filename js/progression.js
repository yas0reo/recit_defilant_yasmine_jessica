export function createProgressBar() {
  return Vue.createApp({
    data() {
      return { progress: 0 };
    },
 
    methods: {
      updateProgress() {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        this.progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      },
    },
 
    mounted() {
      this.updateProgress();
      window.addEventListener("scroll", this.updateProgress, { passive: true });
      window.addEventListener("resize", this.updateProgress);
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