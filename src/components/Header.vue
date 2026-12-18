<template>
  <header
    class="wrapper"
    :class="{ 'hide-navbar': !navIsVisibleScroll && !navIsVisible }"
    ref="root">
    <a class="logo no-line" href="#" ref="logo" :aria-label="t('common.winsible')" @click.prevent="toTop">
      <AtomIcon name="logo" class="icon" ref="logoIcon" />
      <h5><AtomRoll :text="t('common.winsible')" /></h5>
    </a>

    <nav class="menu-desktop" ref="menu">
      <div v-for="item in nav" :key="item.to" class="items-desktop">
        <a
          class="no-line"
          :href="`#${item.to}`"
          v-magnetic="0.25"
          @click.prevent="handleClick(item.to)"
          ><h6><AtomRoll :text="`${item.text},`" /></h6
        ></a>
      </div>

      <AtomLangSwitcher is-desktop />
    </nav>

    <button
      class="menu-mobile"
      type="button"
      :aria-expanded="navIsVisible ? 'true' : 'false'"
      @click="toggleNav">
      <transition name="fade" mode="out-in">
        <h5 v-if="navIsVisible" key="close">{{ t("nav.close") }}</h5>
        <h5 v-else key="menu">{{ t("nav.menu") }}</h5>
      </transition>
    </button>

    <transition name="slide">
      <div class="nav-mobile" v-if="navIsVisible">
        <div class="items">
          <div v-for="(item, i) in nav" :key="item.to" class="item-mobile" :style="{ '--i': i }">
            <a class="no-line" :href="`#${item.to}`" @click.prevent="handleClickMobile(item.to)"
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
  </header>
</template>

<script setup>
import AtomIcon from "./atoms/AtomIcon.vue";
import AtomRoll from "./atoms/AtomRoll.vue";
import AtomLangSwitcher from "./atoms/AtomLangSwitcher.vue";
import { ref, computed, onMounted, onUnmounted, watch } from "vue";
import { useI18n } from "vue-i18n";
import {
  gsap,
  motion,
  lockScroll,
  unlockScroll,
  scrollToTarget,
} from "@/motion/core";

const { t } = useI18n();

const props = defineProps({
  scrollToSection: Function,
});

const root = ref(null);
const logo = ref(null);
const logoIcon = ref(null);
const menu = ref(null);

const navIsVisible = ref(false);

const handleClick = (to) => {
  navIsVisible.value = false;
  props.scrollToSection?.(to);
};

const handleClickMobile = (to) => {
  navIsVisible.value = false;

  setTimeout(() => {
    props.scrollToSection?.(to);
  }, 500);
};

const toTop = () => scrollToTarget(0, { duration: 2.4 });

const toggleNav = () => {
  navIsVisible.value = !navIsVisible.value;
};

const nav = computed(() => [
  { text: t("nav.about"), to: "about" },
  { text: t("nav.projects"), to: "projects" },
  { text: t("nav.contact"), to: "contact" },
]);

watch(navIsVisible, (open) => {
  document.body.style.overflow = open ? "hidden" : "";
  if (open) lockScroll();
  else unlockScroll();
});

const lastScrollPosition = ref(0);
const navIsVisibleScroll = ref(true);

const handleScroll = () => {
  const current = window.scrollY || document.documentElement.scrollTop;

  if (current < 250) {
    navIsVisibleScroll.value = true;
  } else {
    navIsVisibleScroll.value = current < lastScrollPosition.value;
  }

  lastScrollPosition.value = current;
};

let ctx;
let stopReady;

onMounted(() => {
  window.addEventListener("scroll", handleScroll, { passive: true });

  if (!document.documentElement.classList.contains("has-flow")) return;

  ctx = gsap.context(() => {
    // the little star in the logo turns as you travel down the page
    const star = logoIcon.value.$el.querySelector(".logo-star");
    if (star) {
      gsap.to(star, {
        rotation: 720,
        transformOrigin: "50% 50%",
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.6 },
      });
    }

    // drop in together with the hero
    const items = [logo.value, ...menu.value.children];
    if (!motion.ready) gsap.set(items, { autoAlpha: 0, y: -24 });

    stopReady = watch(
      () => motion.ready,
      (ready) => {
        if (!ready) return;
        ctx.add(() =>
          gsap.to(items, {
            autoAlpha: 1,
            y: 0,
            duration: 1.1,
            ease: "expo.out",
            stagger: 0.07,
            delay: 0.35,
          })
        );
      },
      { immediate: true }
    );
  }, root.value);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
  document.body.style.overflow = "";
  stopReady?.();
  ctx?.revert();
});
</script>

<style lang="scss" scoped>
.wrapper {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--bg);
  color: var(--fg);
  z-index: 30;
  padding: $space-16;
  transition: transform 0.5s var(--ease-out);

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

  @media (min-width: $media-sm) {
    display: none;
  }
}

.logo {
  display: flex;
  align-items: center;
  z-index: 2;

  .icon {
    width: 22px;
    height: 23px;
    margin-right: $space-16;
    overflow: visible;
  }
}

h5,
p {
  margin: 0;
}

.nav-mobile {
  position: fixed;
  top: 0;
  left: 0;
  padding: $space-64 * 2.5 $space-16 0;
  background: var(--bg);
  height: 100%;
  width: 100%;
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

.item-mobile {
  overflow: hidden;

  h2 {
    transition: transform 0.9s var(--ease-out) calc(0.2s + var(--i) * 0.08s);
  }
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.6s var(--ease-in-out);
}
.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}
.slide-enter-from .item-mobile h2 {
  transform: translateY(110%);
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
  align-items: center;
  position: absolute;
  left: $space-16;
  right: 0;
}

.fade-enter-active,
.fade-leave-active {
  transition: all 0.35s var(--ease-out);
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(100%);
}
</style>
