<template>
  <div class="bg-beige-40">
    <div class="contact-container container">
      <h3 v-for="contact in contacts" :key="contact.id">
        {{ contact.method
        }}<template v-if="contact.link"
          >: <a :href="contact.link">{{ contact.value }}</a></template
        >
        <template v-else>{{ contact.value }}</template>
      </h3>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const contacts = computed(() => [
  { id: 1, method: t("contact.startConversation") },
  {
    id: 2,
    method: t("contact.methods.mailto"),
    value: "info@winsible.com",
    link: "mailto:info@winsible.com",
  },
  {
    id: 3,
    method: t("contact.methods.call"),
    value: "+420 630 777 777",
    link: "tel:+420630777777",
  },
]);
</script>

<style lang="scss" scoped>
.contact-container {
  padding: $space-64 0;

  @media (min-width: $media-xl) {
    padding: $space-120 0;
  }

  @media (min-width: $media-xxl) {
    padding: $space-160 0;
  }
}
</style>
