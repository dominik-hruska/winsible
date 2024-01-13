<template>
  <div class="wrapper" :class="{ 'hide-navbar': !navIsVisibleScroll }">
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

      <AtomLangSwitcher is-desktop />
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
            <a @click="handleClickMobile(item.to)"
              ><h2>{{ item.text }},</h2></a
            >
          </div>
        </div>

        <div class="nav-bottom">
          <AtomLangSwitcher @close-nav="navIsVisible = false" />

          <AtomIcon name="star" class="icon-small color-orange" />
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import AtomIcon from "./atoms/AtomIcon.vue";
import AtomLangSwitcher from "./atoms/AtomLangSwitcher.vue";
import { ref, computed, onMounted, onUnmounted, watch } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const props = defineProps({
  scrollToSection: Function,
});

const handleClick = (to) => {
  navIsVisible.value = false;
  props.scrollToSection(to);
};

const handleClickMobile = (to) => {
  navIsVisible.value = false;

  setTimeout(() => {
    props.scrollToSection(to);
  }, 500);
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

const toggleBodyScroll = (isNavVisible) => {
  if (isNavVisible) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "";
  }
};

watch(navIsVisible, (newValue) => {
  toggleBodyScroll(newValue);
});

const lastScrollPosition = ref(0);
const navIsVisibleScroll = ref(true);

const handleScroll = () => {
  const currentScrollPosition =
    window.scrollY || document.documentElement.scrollTop;

  if (currentScrollPosition >= 250) {
    if (currentScrollPosition > lastScrollPosition.value) {
      navIsVisibleScroll.value = false;
    } else {
      navIsVisibleScroll.value = true;
    }

    lastScrollPosition.value = currentScrollPosition;
  }
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
  document.body.style.overflow = "";
});
</script>

<style lang="scss" scoped>
.wrapper {
  position: fixed;
  width: 100%;
  display: flex;
  justify-content: space-between;
  background: $color-white;
  z-index: 10;
  padding: $space-16;
  transition: ease transform 0.3s;

  @media (min-width: $media-lg) {
    padding: $space-24;
  }

  &.hide-navbar {
    transform: translateY(-100%);
  }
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
