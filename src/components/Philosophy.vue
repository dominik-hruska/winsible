<template>
  <section class="philosophy" ref="root">
    <div class="philosophy__star" ref="bigStar" aria-hidden="true">
      <AtomIcon name="star" class="philosophy__star-svg" />
    </div>

    <div class="container philosophy__inner">
      <h5 ref="sub">{{ t("philosophy.subtitle") }}</h5>
      <h2 ref="heading">
        <AtomSplit :text="t('philosophy.text1')" />{{ " "
        }}<span class="mark" ref="mark"><AtomSplit :text="t('philosophy.execute')" /></span
        >{{ " " }}<AtomSplit :text="t('philosophy.text2')" />
      </h2>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useI18n } from "vue-i18n";
import AtomIcon from "./atoms/AtomIcon.vue";
import AtomSplit from "./atoms/AtomSplit.vue";
import { gsap } from "@/motion/core";

const { t } = useI18n();

const root = ref(null);
const bigStar = ref(null);
const sub = ref(null);
const heading = ref(null);
const mark = ref(null);

let ctx;

onMounted(() => {
  if (!document.documentElement.classList.contains("has-flow")) {
    mark.value.classList.add("is-marked");
    return;
  }

  ctx = gsap.context(() => {
    gsap
      .timeline({
        scrollTrigger: {
          trigger: heading.value,
          start: "top 78%",
          toggleActions: "play none none reverse",
        },
      })
      .from(sub.value, { autoAlpha: 0, y: 24, duration: 0.9, ease: "expo.out" })
      .from(
        heading.value.querySelectorAll(".wi"),
        { yPercent: 118, duration: 1.25, ease: "expo.out", stagger: 0.035 },
        0.1
      )
      .fromTo(
        mark.value,
        { "--mk": 0 },
        {
          "--mk": 1,
          duration: 0.9,
          ease: "expo.inOut",
          onStart: () => mark.value.classList.add("is-marked"),
          onReverseComplete: () => mark.value.classList.remove("is-marked"),
        },
        0.8
      );

    // A giant star turns slowly behind the statement
    gsap.fromTo(
      bigStar.value,
      { rotation: -40, yPercent: 12 },
      {
        rotation: 140,
        yPercent: -12,
        ease: "none",
        scrollTrigger: { trigger: root.value, start: "top bottom", end: "bottom top", scrub: true },
      }
    );
  }, root.value);
});

onBeforeUnmount(() => ctx?.revert());
</script>

<style lang="scss" scoped>
.philosophy {
  position: relative;
  overflow: hidden;
  padding: clamp(7rem, 24vh, 16rem) 0 clamp(5rem, 16vh, 11rem);
}

.philosophy__inner {
  position: relative;
  z-index: 1;
}

.philosophy__star {
  --s: min(80vw, 1000px);
  position: absolute;
  top: 50%;
  right: -14vw;
  width: var(--s);
  height: var(--s);
  margin-top: calc(var(--s) / -2);
  color: var(--accent);
  opacity: 0.16;
  pointer-events: none;
  will-change: transform;
}

.philosophy__star-svg {
  width: 100%;
  height: 100%;
}

h5 {
  @media (min-width: $media-xl) {
    margin-bottom: $space-24;
  }
}

h2 {
  margin-bottom: 0;

  @media (min-width: $media-xl) {
    max-width: 64%;
  }
}

.mark {
  --mk: 1;
  position: relative;
  isolation: isolate;
  display: inline-block;
  vertical-align: top;
  color: var(--fg);
  transition: color 0.5s var(--ease-out) 0.25s;

  &::before {
    content: "";
    position: absolute;
    inset: 0.18em -0.12em 0.1em;
    z-index: -1;
    background: var(--fg);
    border-radius: 0.08em;
    transform: scaleX(var(--mk));
    transform-origin: 0 50%;
  }

  &.is-marked {
    color: var(--accent);
  }
}
</style>
