<template>
  <section class="contact theme-beige" ref="root">
    <div class="contact__inner container">
      <div class="contact__head">
        <h2 class="contact__title" ref="title">
          <AtomSplit :text="t('contact.startConversation')" type="chars" />
        </h2>
        <span class="contact__star" ref="star" aria-hidden="true">
          <AtomIcon name="star" class="contact__star-svg" />
        </span>
      </div>

      <ul class="contact__list" ref="list">
        <li v-for="contact in contacts" :key="contact.id" class="contact__item">
          <span class="contact__label">{{ contact.method }}</span>
          <a :href="contact.link" class="contact__link" v-magnetic="0.12">{{ contact.value }}</a>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { useI18n } from "vue-i18n";
import AtomIcon from "./atoms/AtomIcon.vue";
import AtomSplit from "./atoms/AtomSplit.vue";
import { gsap } from "@/motion/core";

const { t } = useI18n();

const contacts = computed(() => [
  {
    id: 1,
    method: t("contact.methods.mailto"),
    value: "info@winsible.com",
    link: "mailto:info@winsible.com",
  },
  {
    id: 2,
    method: t("contact.methods.call"),
    value: "+420 630 777 777",
    link: "tel:+420630777777",
  },
]);

const root = ref(null);
const title = ref(null);
const star = ref(null);
const list = ref(null);

let ctx;

onMounted(() => {
  if (!document.documentElement.classList.contains("has-flow")) return;

  ctx = gsap.context(() => {
    gsap
      .timeline({
        scrollTrigger: { trigger: root.value, start: "top 65%", toggleActions: "play none none reverse" },
      })
      .from(title.value.querySelectorAll(".c"), {
        yPercent: 118,
        rotate: 8,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.018,
      })
      .from(star.value, { scale: 0, rotation: -180, duration: 1.4, ease: "expo.out" }, 0.3)
      .from(
        list.value.children,
        { autoAlpha: 0, y: 40, duration: 1.1, ease: "expo.out", stagger: 0.12 },
        0.35
      );

    gsap.to(star.value.firstElementChild, {
      rotation: 360,
      ease: "none",
      scrollTrigger: { trigger: root.value, start: "top bottom", end: "bottom top", scrub: true },
    });
  }, root.value);
});

onBeforeUnmount(() => ctx?.revert());
</script>

<style lang="scss" scoped>
.contact {
  position: relative;
  z-index: 2;
  border-radius: 0 0 clamp(28px, 5vw, 80px) clamp(28px, 5vw, 80px);
}

.contact__inner {
  padding: clamp(5rem, 16vh, 12rem) 0 clamp(4.5rem, 14vh, 10rem);
}

.contact__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: $space-32;
  margin-bottom: clamp(3rem, 9vh, 6rem);
}

.contact__title {
  font-size: clamp(2.6rem, 7vw, 7.5rem);
  line-height: 1;
  letter-spacing: -0.045em;
  margin: 0;
  max-width: 11em;
}

.contact__star {
  flex: none;
  width: clamp(48px, 8vw, 128px);
  height: clamp(48px, 8vw, 128px);
  color: var(--accent);
}

.contact__star-svg {
  width: 100%;
  height: 100%;
}

.contact__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: $space-32;

  @media (min-width: $media-lg) {
    grid-template-columns: repeat(2, max-content);
    column-gap: clamp(3rem, 8vw, 9rem);
  }
}

.contact__item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: $space-8;
}

.contact__label {
  color: var(--muted);
  font-weight: $semibold-weight;
}

.contact__link {
  display: inline-block;
  font-size: calc(1.4rem + 1.6vw);
  font-weight: $medium-weight;
  letter-spacing: -0.03em;
  line-height: 1.2;
  transition: color 0.4s var(--ease-out);

  @media (min-width: $media-xl) {
    font-size: 2.75rem;
  }

  &:hover {
    color: var(--accent);
  }
}
</style>
