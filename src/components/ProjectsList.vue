<template>
  <section class="projects" ref="root">
    <div class="projects__pin" ref="pin">
      <div class="projects__track" ref="track">
        <div class="projects__intro" ref="intro">
          <h3 class="projects__title"><AtomSplit :text="t('projects.title')" /></h3>
          <h3 class="projects__desc"><AtomSplit :text="t('projects.description')" /></h3>
        </div>

        <article
          v-for="(item, i) in items"
          :key="i"
          class="card"
          :class="`card--${i}`"
          data-cursor="view"
          :data-cursor-label="t('projects.view')">
          <div class="card__frame">
            <img :src="item.src" class="card__img" alt="" />
          </div>
          <div class="card__meta">
            <span class="card__index">{{ pad(i + 1) }}</span>
            <div>
              <p class="card__title">{{ item.title }}</p>
              <p class="card__desc">{{ item.description }}</p>
            </div>
          </div>
        </article>
      </div>

      <div class="projects__hud" aria-hidden="true">
        <span class="projects__count"
          ><span ref="countEl">01</span> / {{ pad(items.length) }}</span
        >
        <span class="projects__bar"><span class="projects__bar-fill" ref="barEl"></span></span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { useI18n } from "vue-i18n";
import AtomSplit from "./atoms/AtomSplit.vue";
import { gsap, MQ, clamp } from "@/motion/core";

const { t } = useI18n();

const images = import.meta.glob("../assets/img/*.png", { eager: true, import: "default" });

const items = computed(() =>
  [0, 1, 2, 3, 4].map((i) => ({
    src: images[`../assets/img/${i}.png`],
    title: t("projects.placeholderTitle"),
    description: t("projects.placeholderDescription"),
  }))
);

const pad = (n) => String(n).padStart(2, "0");

const root = ref(null);
const pin = ref(null);
const track = ref(null);
const intro = ref(null);
const countEl = ref(null);
const barEl = ref(null);

let mm;

onMounted(() => {
  mm = gsap.matchMedia(root.value);

  // Shared: the heading rises in word by word
  mm.add(MQ.motion, () => {
    gsap.from(intro.value.querySelectorAll(".wi"), {
      yPercent: 118,
      duration: 1.2,
      ease: "expo.out",
      stagger: 0.025,
      scrollTrigger: { trigger: intro.value, start: "top 80%", toggleActions: "play none none reverse" },
    });
  });

  // Desktop: the projects slide past horizontally while the section is pinned
  mm.add(`${MQ.motion} and ${MQ.desktop}`, () => {
    root.value.classList.add("is-horizontal");

    const cards = [...track.value.querySelectorAll(".card")];
    const frames = cards.map((c) => c.querySelector(".card__frame"));
    const distance = () => track.value.scrollWidth - window.innerWidth;

    // frames lean into fast scrolling and settle back
    const skew = { value: 0 };
    const setSkew = gsap.quickSetter(frames, "skewX", "deg");

    const scrollTween = gsap.to(track.value, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: pin.value,
        start: "top top",
        end: () => `+=${distance()}`,
        pin: true,
        scrub: true,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          barEl.value.style.transform = `scaleX(${self.progress})`;
          countEl.value.textContent = pad(Math.round(self.progress * (cards.length - 1)) + 1);

          const s = clamp(self.getVelocity() / -320, -7, 7);
          if (Math.abs(s) > Math.abs(skew.value)) {
            skew.value = s;
            gsap.to(skew, {
              value: 0,
              duration: 0.9,
              ease: "power3",
              overwrite: true,
              onUpdate: () => setSkew(skew.value),
            });
          }
        },
      },
    });

    cards.forEach((card) => {
      const frame = card.querySelector(".card__frame");
      const img = card.querySelector(".card__img");
      const meta = card.querySelector(".card__meta");

      gsap.fromTo(
        frame,
        { clipPath: "inset(14% 0% 14% 100%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            containerAnimation: scrollTween,
            start: "left 100%",
            end: "left 45%",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        img,
        { xPercent: 8, scale: 1.18 },
        {
          xPercent: -8,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            containerAnimation: scrollTween,
            start: "left right",
            end: "right left",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        meta,
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          ease: "expo.out",
          scrollTrigger: {
            trigger: card,
            containerAnimation: scrollTween,
            start: "left 70%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => root.value?.classList.remove("is-horizontal");
  });

  // Smaller screens: images unfold from the bottom and drift slightly
  mm.add(`${MQ.motion} and (max-width: 991.98px)`, () => {
    track.value.querySelectorAll(".card").forEach((card) => {
      const frame = card.querySelector(".card__frame");
      const img = card.querySelector(".card__img");

      const tl = gsap.timeline({
        scrollTrigger: { trigger: card, start: "top 88%", toggleActions: "play none none reverse" },
      });
      tl.fromTo(
        frame,
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.out" }
      ).fromTo(img, { scale: 1.35 }, { scale: 1, duration: 1.8, ease: "expo.out" }, 0);

      gsap.fromTo(
        img,
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: "none",
          scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    });
  });
});

onBeforeUnmount(() => mm?.revert());
</script>

<style lang="scss" scoped>
.projects__pin {
  position: relative;
  padding: clamp(4rem, 12vh, 9rem) 0;
}

.projects__track {
  display: flex;
  flex-wrap: wrap;
  gap: $space-48;
  margin: 0 $space-16;

  @media (min-width: $media-lg) {
    margin: 0 $space-24;
  }
}

.projects__intro {
  flex: 0 0 100%;
  margin-bottom: $space-16;
}

.projects__desc {
  color: var(--muted);
  margin-bottom: 0;
}

.card {
  flex: 0 0 100%;

  @media (min-width: $media-md) {
    &:nth-of-type(1),
    &:nth-of-type(2) {
      flex: 0 0 calc(50% - (#{$space-48} / 2));
    }

    &:nth-of-type(n + 3) {
      flex: 0 0 calc(33.3333% - (#{$space-48} * 2 / 3));
    }
  }
}

.card__frame {
  position: relative;
  overflow: hidden;
  height: 210px;

  @media (min-width: $media-lg) {
    height: 310px;
  }

  @media (min-width: $media-xxl) {
    height: 420px;
  }
}

.card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  will-change: transform;
}

.card__meta {
  display: flex;
  gap: $space-16;
  padding-top: $space-16;

  p {
    margin: 0;
  }
}

.card__index {
  color: var(--muted);
  font-variant-numeric: tabular-nums;
  font-weight: $semibold-weight;
}

.card__title {
  font-weight: $semibold-weight;
  padding-bottom: $space-4;
}

.projects__hud {
  display: none;
}

// Desktop with motion: a pinned, horizontal gallery

.projects.is-horizontal {
  .projects__pin {
    display: flex;
    align-items: center;
    height: 100vh;
    height: 100svh;
    padding: 0;
    overflow: hidden;
  }

  .projects__track {
    flex-wrap: nowrap;
    align-items: center;
    gap: 5vw;
    width: max-content;
    height: 74vh;
    margin: 0;
    padding: 0 12vw 0 $space-24;
    will-change: transform;
  }

  .projects__intro {
    flex: none;
    width: 34vw;
    margin: 0 4vw 0 0;
  }

  .card {
    flex: none;
    display: flex;
    flex-direction: column;
  }

  .card__frame {
    height: var(--h);
    aspect-ratio: var(--ar);
    will-change: clip-path, transform;
  }

  .card__img {
    width: 124%;
    max-width: none;
    margin-left: -12%;
  }

  .card--0 {
    --h: 50vh;
    --ar: 1.24;
    align-self: flex-end;
  }

  .card--1 {
    --h: 62vh;
    --ar: 0.62;
    align-self: flex-start;
  }

  .card--2 {
    --h: 44vh;
    --ar: 1.29;
    align-self: center;
  }

  .card--3 {
    --h: 52vh;
    --ar: 1.22;
    align-self: flex-end;
  }

  .card--4 {
    --h: 58vh;
    --ar: 0.9;
    align-self: flex-start;
  }

  .projects__hud {
    position: absolute;
    left: $space-24;
    right: $space-24;
    bottom: 5vh;
    display: flex;
    align-items: center;
    gap: $space-24;
    font-weight: $semibold-weight;
    font-variant-numeric: tabular-nums;
  }

  .projects__count {
    flex: none;
  }

  .projects__bar {
    position: relative;
    flex: 1;
    height: 1px;
    background: var(--line);
    overflow: hidden;
  }

  .projects__bar-fill {
    position: absolute;
    inset: 0;
    background: var(--fg);
    transform: scaleX(0);
    transform-origin: 0 50%;
  }
}
</style>
