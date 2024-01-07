<template>
  <div class="container">
    <div class="wrapper">
      <div class="logo">
        <AtomIcon name="logo" class="icon color-orange" width="22" />

        <h5>winsible</h5>
      </div>

      <div class="menu-desktop">
        <div v-for="item in nav" :key="item.text" class="items-desktop">
          <a @click="handleClick(item.to)"
            ><h6>{{ item.text }},</h6></a
          >
        </div>

        <AtomLangSwitcher />
      </div>

      <div class="menu-mobile" @click="toggleNav">
        <transition name="fade" mode="out-in">
          <h5 v-if="navIsVisible">{{ $t("nav.close") }}</h5>
          <h5 v-else>{{ $t("nav.menu") }}</h5>
        </transition>
      </div>

      <transition name="slide">
        <div class="nav-mobile" v-if="navIsVisible">
          <div class="items">
            <div v-for="item in nav" :key="item.text">
              <a @click="handleClick(item.to)"
                ><h2>{{ item.text }},</h2></a
              >
            </div>
          </div>

          <div class="nav-bottom">
            <AtomLangSwitcher />

            <AtomIcon name="star" class="icon-small color-orange" />
          </div>
        </div>
      </transition>
    </div>
  </div>
</template>

<script setup>
import AtomIcon from "./atoms/AtomIcon.vue";
import AtomLangSwitcher from "./atoms/AtomLangSwitcher.vue";
import { ref, computed } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const props = defineProps({
  scrollToSection: Function,
});

const handleClick = (to) => {
  props.scrollToSection(to);
  navIsVisible.value = false;
};

const navIsVisible = ref(false);

const toggleNav = () => {
  navIsVisible.value = !navIsVisible.value;
};

const nav = computed(() => [
  { text: t("nav.about"), to: "about" },
  { text: t("nav.projects"), to: "projects" },
  { text: t("nav.contact"), to: "contact" },
]);
</script>

<style lang="scss" scoped>
.container {
  margin-top: $space-32;
}

.wrapper {
  display: flex;
  justify-content: space-between;
}

.menu-desktop {
  display: none;

  @media (min-width: $media-sm) {
    display: flex;
    align-items: center;
  }

  .items-desktop {
    margin-right: $space-24;
  }
}

.menu-mobile {
  display: flex;
  align-items: center;
  outline: none;
  z-index: 2;

  h4 {
    margin-bottom: 0;
  }

  @media (min-width: $media-sm) {
    display: none;
  }
}

.logo {
  display: flex;
  align-items: center;
  z-index: 2;

  .icon {
    margin-right: $space-16;
  }
}

h5,
p {
  margin: 0;
}

.nav-mobile {
  position: fixed;
  top: 0;
  padding-top: $space-64 * 2.5;
  background: $color-white;
  height: 100%;
  width: 100%;
  transition: transform 0.5s ease-in-out;
  z-index: 1;

  .items {
    margin-bottom: $space-64 * 3;

    h2 {
      margin-bottom: $space-16;
    }
  }

  @media (min-width: $media-sm) {
    display: none;
  }
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.5s ease-in-out;
}
.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}
.slide-enter-to {
  transform: translateX(0);
}

.icon-small {
  width: $space-16;
  margin-right: $space-32;
}

.nav-bottom {
  display: flex;
  justify-content: space-between;
  position: absolute;
  width: 100%;
}

.fade-enter-active {
  transition: all 0.5s ease-in-out;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(100%);
}
</style>
