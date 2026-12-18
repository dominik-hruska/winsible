<template>
  <div class="progress" aria-hidden="true">
    <div class="progress__bar" ref="bar"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { gsap } from "@/motion/core";

const bar = ref(null);
let tween;

onMounted(() => {
  if (!document.documentElement.classList.contains("has-flow")) return;

  tween = gsap.fromTo(
    bar.value,
    { scaleX: 0 },
    {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
    }
  );
});

onBeforeUnmount(() => {
  tween?.scrollTrigger?.kill();
  tween?.kill();
});
</script>

<style lang="scss" scoped>
.progress {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  height: 3px;
  pointer-events: none;
}

.progress__bar {
  height: 100%;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: 0 50%;
}

html:not(.has-flow) .progress {
  display: none;
}
</style>
