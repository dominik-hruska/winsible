<template>
  <span class="split" :class="[`split--${type}`, { 'split--mask': mask }]"
    ><span class="sr-only">{{ text }}</span
    ><span class="split__inner" aria-hidden="true"
      ><template v-for="(word, wi) in words" :key="wi"
        ><span class="w"
          ><span class="wi"
            ><template v-if="type === 'chars'"
              ><span v-for="(ch, ci) in word" :key="ci" class="c">{{ ch }}</span></template
            ><template v-else>{{ word }}</template></span
          ></span
        >{{ wi < words.length - 1 ? " " : "" }}</template
      ></span
    ></span
  >
</template>

<script setup>
import { computed } from "vue";

// Splits text into words (and optionally characters) rendered by Vue itself,
// so GSAP can animate the pieces and i18n re-renders stay safe.
const props = defineProps({
  text: { type: String, default: "" },
  type: { type: String, default: "words" }, // "words" | "chars"
  mask: { type: Boolean, default: true },
});

const words = computed(() =>
  props.text
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => (props.type === "chars" ? [...w] : w))
);
</script>

<style lang="scss" scoped>
.split__inner {
  display: inline;
}

.w {
  display: inline-block;
  white-space: nowrap;
}

.split--mask .w {
  overflow: hidden;
  vertical-align: top;
  // room for descenders and accents inside the mask
  padding: 0.08em 0.04em 0.14em;
  margin: -0.08em -0.04em -0.14em;
}

.wi,
.c {
  display: inline-block;
  will-change: transform;
}
</style>
