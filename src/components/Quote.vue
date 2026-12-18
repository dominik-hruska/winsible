<template>
  <section class="quote section" ref="root">
    <h2 class="container quote__text" ref="text">
      <AtomSplit :text="t('quote.text1')" :mask="false" />{{ " "
      }}<span class="hl" ref="hl"><AtomSplit :text="t('quote.highlight')" :mask="false" /></span
      >{{ " " }}<AtomSplit :text="t('quote.text2')" :mask="false" />
    </h2>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useI18n } from "vue-i18n";
import AtomSplit from "./atoms/AtomSplit.vue";
import { gsap } from "@/motion/core";

const { t } = useI18n();

const root = ref(null);
const text = ref(null);
const hl = ref(null);

let ctx;

onMounted(() => {
  if (!document.documentElement.classList.contains("has-flow")) return;

  // Words light up one by one as you read down the page
  ctx = gsap.context(() => {
    const words = [...text.value.querySelectorAll(".wi")];
    const firstHl = words.indexOf(hl.value.querySelector(".wi"));
    const step = 0.12;

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: text.value,
        start: "top 85%",
        end: "bottom 60%",
        scrub: true,
      },
    });

    tl.fromTo(words, { opacity: 0.12 }, { opacity: 1, duration: 0.5, stagger: step }, 0);
    tl.fromTo(hl.value, { "--hl": "0%" }, { "--hl": "100%", duration: 0.9, ease: "power2.inOut" }, firstHl * step + 0.2);
  }, root.value);
});

onBeforeUnmount(() => ctx?.revert());
</script>

<style lang="scss" scoped>
.quote__text {
  margin-bottom: 0;

  @media (min-width: $media-xl) {
    max-width: 80%;
  }
}

.hl {
  --hl: 100%;
  color: var(--accent);
  background-image: linear-gradient(currentColor, currentColor);
  background-repeat: no-repeat;
  background-position: 0 88%;
  background-size: var(--hl) 0.07em;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}
</style>
