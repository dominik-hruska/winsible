<template>
  <div class="custom-dropdown" @click="toggleDropdown">
    <h6>
      {{
        selectedLanguage === "cs"
          ? $t("nav.langCodeCzech")
          : $t("nav.langCodeEnglish")
      }}
    </h6>

    <div v-if="dropdownOpen" class="dropdown-menu">
      <h6 @click="selectLanguage('cs')" v-if="selectedLanguage !== 'cs'">
        {{ $t("nav.langCodeCzech") }}
      </h6>
      <h6 @click="selectLanguage('en')" v-if="selectedLanguage !== 'en'">
        {{ $t("nav.langCodeEnglish") }}
      </h6>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useI18n } from "vue-i18n";

const { locale } = useI18n();

const selectedLanguage = ref("cs");
const dropdownOpen = ref(false);

const toggleDropdown = () => {
  dropdownOpen.value = !dropdownOpen.value;
};

const selectLanguage = (lang) => {
  selectedLanguage.value = lang;
  locale.value = lang;
  dropdownOpen.value = false;
};

const closeDropdown = (event) => {
  if (!event.target.closest(".custom-dropdown")) {
    dropdownOpen.value = false;
  }
};

onMounted(() => {
  document.addEventListener("click", closeDropdown);
});

onUnmounted(() => {
  document.removeEventListener("click", closeDropdown);
});
</script>

<style lang="scss" scoped>
.custom-dropdown {
  position: relative;
  cursor: pointer;
}

.dropdown-menu {
  position: absolute;

  h6 {
    margin-top: $space-16;
  }
}

h6 {
  color: $color-beige;

  &:hover {
    color: $color-beige-hover;
  }
}
</style>
