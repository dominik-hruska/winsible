<template>
  <div v-if="isDesktop" class="custom-dropdown" @click="toggleDropdown">
    <h6>
      {{
        selectedLanguage === "cs"
          ? $t("nav.langCodeCzech")
          : $t("nav.langCodeEnglish")
      }}
    </h6>

    <div v-if="dropdownOpen" class="dropdown-menu">
      <h6 @click.stop="selectLanguage('cs', $event)" v-if="selectedLanguage !== 'cs'">
        {{ $t("nav.langCodeCzech") }}
      </h6>
      <h6 @click.stop="selectLanguage('en', $event)" v-if="selectedLanguage !== 'en'">
        {{ $t("nav.langCodeEnglish") }}
      </h6>
    </div>
  </div>

  <div class="is-mobile" v-else>
    <h6 @click="selectLanguage('cs', $event)" :class="{ active: selectedLanguage === 'cs' }">
      {{ $t("nav.langCodeCzech") }}
    </h6>
    <h6 @click="selectLanguage('en', $event)" :class="{ active: selectedLanguage === 'en' }">
      {{ $t("nav.langCodeEnglish") }}
    </h6>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from "vue";
import { useI18n } from "vue-i18n";
import { switchLocale } from "@/motion/localeSwitch";

defineProps({
  isDesktop: {
    type: Boolean,
    default: false,
  },
});

const { locale } = useI18n();

const selectedLanguage = ref(locale.value);
const dropdownOpen = ref(false);

// Keep selectedLanguage in sync with locale changes
watch(locale, (newLocale) => {
  selectedLanguage.value = newLocale;
  document.documentElement.lang = newLocale;
});

const toggleDropdown = () => {
  dropdownOpen.value = !dropdownOpen.value;
};

const emit = defineEmits(["close-nav"]);

const selectLanguage = (lang, event) => {
  dropdownOpen.value = false;
  emit("close-nav");
  switchLocale(locale, lang, event ? { x: event.clientX, y: event.clientY } : null);
};

const closeDropdown = (event) => {
  if (!event.target.closest(".custom-dropdown")) {
    dropdownOpen.value = false;
  }
};

const handleScroll = () => {
  if (dropdownOpen.value) {
    dropdownOpen.value = false;
  }
};

onMounted(() => {
  document.addEventListener("click", closeDropdown);
  window.addEventListener("scroll", handleScroll, { passive: true });
});

onUnmounted(() => {
  document.removeEventListener("click", closeDropdown);
  window.removeEventListener("scroll", handleScroll);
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
    margin-top: $space-48;
  }
}

h6 {
  color: var(--muted);
  transition: color 0.3s;

  &:hover,
  &.active {
    color: var(--fg);
  }
}

.is-mobile {
  display: flex;

  :first-child {
    margin-right: $space-16;
  }
}
</style>
