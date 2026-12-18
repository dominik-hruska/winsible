<template>
  <footer class="footer theme-dark" ref="root">
    <div class="footer__inner" ref="inner">
      <div class="footer-container container">
        <div class="footer__col">
          <p class="title">{{ t("footer.navigation") }}</p>
          <div v-for="item in nav" :key="item.to" class="items">
            <a
              class="no-line"
              :href="`#${item.to}`"
              v-magnetic="0.2"
              @click.prevent="scrollToSection(item.to)"
              ><AtomRoll :text="item.text"
            /></a>
          </div>
        </div>

        <div class="footer__col">
          <p class="title">{{ t("footer.talkToUs") }}</p>
          <div v-for="item in social" :key="item.text" class="items">
            <a class="no-line" :href="item.value" v-magnetic="0.2"><AtomRoll :text="item.text" /></a>
          </div>
        </div>

        <button class="back-top" type="button" v-magnetic="0.3" @click="toTop">
          <AtomRoll :text="t('footer.backToTop')" />
          <span class="back-top__icon" aria-hidden="true"><AtomIcon name="star" /></span>
        </button>
      </div>

      <div class="resize" ref="wordmark" aria-hidden="true">
        <div class="resize-inner">
          <span
            v-for="(letter, index) in letters"
            :key="index"
            class="letter"
            :class="{ 'is-i': letter === 'i' }">
            <span class="letter__glyph">{{ letter === "i" ? "ı" : letter }}</span>
            <AtomIcon v-if="letter === 'i'" name="star" class="letter__dot" />
          </span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { useI18n } from "vue-i18n";
import AtomIcon from "./atoms/AtomIcon.vue";
import AtomRoll from "./atoms/AtomRoll.vue";
import { gsap, hasFinePointer, scrollToSection, scrollToTarget } from "@/motion/core";

const { t } = useI18n();

const nav = computed(() => [
  { text: t("nav.about"), to: "about" },
  { text: t("nav.projects"), to: "projects" },
  { text: t("nav.contact"), to: "contact" },
]);

const social = computed(() => [
  { text: "info@winsible.com", value: "mailto:info@winsible.com" },
  { text: t("footer.facebook"), value: "https://facebook.com" },
  { text: t("footer.linkedin"), value: "https://www.linkedin.com" },
  { text: t("footer.x"), value: "https://x.com" },
]);

const letters = "winsible".split("");

const root = ref(null);
const inner = ref(null);
const wordmark = ref(null);

const toTop = () => scrollToTarget(0, { duration: 2.8 });

let ctx;
let onMove;
let onLeave;

onMounted(() => {
  if (!document.documentElement.classList.contains("has-flow")) return;

  ctx = gsap.context(() => {
    const glyphs = wordmark.value.querySelectorAll(".letter__glyph");
    const dots = wordmark.value.querySelectorAll(".letter__dot");

    // The footer is uncovered from underneath the contact card
    gsap.fromTo(
      inner.value,
      { yPercent: -40 },
      {
        yPercent: 0,
        ease: "none",
        scrollTrigger: { trigger: root.value, start: "top bottom", end: "bottom bottom", scrub: true },
      }
    );

    // ...and the wordmark rises letter by letter, the i's get their stars last
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root.value, start: "top 70%", end: "bottom bottom", scrub: true },
      })
      .fromTo(glyphs, { yPercent: 105 }, { yPercent: 0, duration: 0.5, stagger: 0.06, ease: "power2.out" }, 0)
      .fromTo(dots, { scale: 0, rotation: -180 }, { scale: 1, rotation: 0, duration: 0.25, stagger: 0.1, ease: "back.out(2.5)" }, 0.62);

    // Letters near the cursor swell (Inter is a variable font)
    if (hasFinePointer()) {
      const letterEls = [...wordmark.value.querySelectorAll(".letter")];
      const setters = letterEls.map((el) =>
        gsap.quickTo(el, "--wght", { duration: 0.6, ease: "power3.out" })
      );

      onMove = (e) => {
        const reach = window.innerWidth * 0.2;
        letterEls.forEach((el, i) => {
          const r = el.getBoundingClientRect();
          const d = Math.abs(e.clientX - (r.left + r.width / 2));
          const k = Math.max(0, 1 - d / reach);
          setters[i](500 + 380 * k * k);
        });
      };
      onLeave = () => setters.forEach((set) => set(500));

      wordmark.value.addEventListener("pointermove", onMove);
      wordmark.value.addEventListener("pointerleave", onLeave);
    }
  }, root.value);
});

onBeforeUnmount(() => {
  if (onMove) wordmark.value?.removeEventListener("pointermove", onMove);
  if (onLeave) wordmark.value?.removeEventListener("pointerleave", onLeave);
  ctx?.revert();
});
</script>

<style lang="scss" scoped>
$curtain: clamp(28px, 5vw, 80px);

.footer {
  position: relative;
  z-index: 1;
  overflow: hidden;
  // reach up behind the contact card's rounded corners
  margin-top: calc(-1 * #{$curtain});
  padding-top: $curtain;
}

.footer-container {
  display: flex;
  flex-direction: column;
  gap: $space-48;
  padding: $space-64 0;

  @media (min-width: $media-md) {
    flex-direction: row;
  }

  @media (min-width: $media-xl) {
    gap: $space-64;
    padding-bottom: $space-120;
  }
}

.title {
  font-weight: $semibold-weight;
  color: var(--muted);
}

.items {
  margin-bottom: $space-8;
}

.back-top {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: $space-16;
  font-weight: $semibold-weight;

  @media (min-width: $media-md) {
    margin-left: auto;
  }
}

.back-top__icon {
  display: grid;
  place-items: center;
  width: $space-48;
  height: $space-48;
  border: 1px solid var(--line);
  border-radius: 50%;
  color: var(--accent);
  transition: transform 0.8s var(--ease-out), background-color 0.4s;

  :deep(svg) {
    width: 14px;
    height: 14px;
  }
}

.back-top:hover .back-top__icon {
  transform: rotate(180deg);
  background-color: rgba(255, 255, 255, 0.06);
}

.resize {
  width: 100%;
  margin: 0;
  padding: 0 $space-16;
  display: flex;
  align-items: flex-end;
  overflow: hidden;
  font-size: 22vw;
  white-space: nowrap;
  line-height: 1;
  text-align: center;

  @media (min-width: $media-lg) {
    padding: 0 $space-24;
  }
}

.resize-inner {
  --descender-fix: 0.15em;
  transform: translateY(var(--descender-fix));
  display: flex;
  justify-content: space-between;
  width: 100%;
}

.letter {
  --wght: 500;
  position: relative;
  display: inline-block;
  font-weight: var(--wght);
}

.letter__glyph {
  display: inline-block;
  will-change: transform;
}

.letter__dot {
  position: absolute;
  left: 50%;
  top: 0.17em;
  width: 0.19em;
  height: 0.19em;
  margin: -0.095em 0 0 -0.095em;
  color: $color-orange;
}
</style>
