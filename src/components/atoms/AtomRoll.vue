<template>
  <span class="roll"
    ><span class="sr-only">{{ text }}</span
    ><span class="roll__row" aria-hidden="true"
      ><span v-for="(ch, i) in chars" :key="'a' + i" class="roll__c" :style="{ '--i': i }">{{ ch }}</span></span
    ><span class="roll__row roll__row--clone" aria-hidden="true"
      ><span v-for="(ch, i) in chars" :key="'b' + i" class="roll__c" :style="{ '--i': i }">{{ ch }}</span></span
    ></span
  >
</template>

<script setup>
import { computed } from "vue";

// Letters roll up and are replaced by a copy from below on hover of the
// closest link/button.
const props = defineProps({
  text: { type: String, default: "" },
});

const chars = computed(() => [...props.text].map((c) => (c === " " ? "\u00A0" : c)));
</script>

<style lang="scss">
.roll {
  position: relative;
  display: inline-flex;
  overflow: hidden;
  vertical-align: top;
  line-height: 1.2;
}

.roll__row {
  display: inline-flex;
}

.roll__row--clone {
  position: absolute;
  left: 0;
  top: 100%;
}

.roll__c {
  display: inline-block;
  transition: transform 0.55s cubic-bezier(0.7, 0, 0.2, 1);
  transition-delay: calc(var(--i) * 0.018s);
}

a:hover .roll__c,
button:hover .roll__c,
.roll-hover:hover .roll__c,
a:focus-visible .roll__c,
button:focus-visible .roll__c {
  transform: translateY(-100%);
}

@media (prefers-reduced-motion: reduce) {
  .roll__c {
    transition: none;
  }
}
</style>
