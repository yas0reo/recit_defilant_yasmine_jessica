export function createNavigation(chapters) {
  return Vue.createApp({
    data() {
      return {
        chapters,
        activeChapterIndex: 0,
      };
    },

    methods: {
      goTo(id) {
        const chapter = this.chapters.find((item) => item.id === id);
        if (chapter?.targetId === "intro") {
          window.scrollTo(0, 0);
          return;
        }

        const section = document.getElementById(chapter?.targetId || id);
        if (!section) return;

        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;

        section.scrollIntoView({
          behavior: reduced ? "auto" : "smooth",
          block: "start",
        });
      },

      updateActive() {
        const middle = window.innerHeight / 2;
        let activeIndex = 0;

        this.chapters.forEach((chapter, index) => {
          const section = document.getElementById(chapter.id);

          if (section && section.getBoundingClientRect().top <= middle) {
            activeIndex = index;
          }
        });

        this.activeChapterIndex = activeIndex;
      },
    },

    mounted() {
      this.updateActive();
      window.addEventListener("scroll", this.updateActive, {
        passive: true,
      });
      window.addEventListener("resize", this.updateActive);
    },

    beforeUnmount() {
      window.removeEventListener("scroll", this.updateActive);
      window.removeEventListener("resize", this.updateActive);
    },
  }).mount("#navigation");
}
