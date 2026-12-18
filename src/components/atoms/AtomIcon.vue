<template>
  <component :is="icon" class="svg" />
</template>

<script setup>
import { computed } from "vue";

// Icons are bundled eagerly so they exist in the DOM on first render –
// the animations measure and move them right after mount.
const icons = import.meta.glob("../../assets/img/icons/*.svg", {
  eager: true,
  import: "default",
});

const props = defineProps({
  name: String,
});

const icon = computed(() => icons[`../../assets/img/icons/${props.name}.svg`]);
</script>

<style lang="scss" scoped>
.svg {
  fill: currentColor;
}
</style>
