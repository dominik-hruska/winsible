<template>
  <component :is="asyncIconComponent" class="svg" />
</template>

<script setup>
import { defineAsyncComponent } from "vue";

const props = defineProps({
  name: String,
});

const asyncIconComponent = defineAsyncComponent(() => {
  return import(`../../assets/img/icons/${props.name}.svg`);
});
</script>

<style lang="scss" scoped>
.svg {
  fill: currentColor;
}
</style>
