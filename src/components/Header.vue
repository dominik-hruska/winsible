<template>
  <div class="container">
    <div class="wrapper">
      <div class="logo">
        <AtomIcon name="logo" class="icon color-orange" width="22" />

        <h5>winsible</h5>
      </div>

      <div class="menu-desktop">
        <p>About,</p>
        <p>Project,</p>
        <p>Contact,</p>
        <select v-model="$i18n.locale">
          <option value="cs">{{ $t("nav.langCodeCzech") }}</option>
          <option value="en">{{ $t("nav.langCodeEnglish") }}</option>
        </select>
      </div>

      <div class="menu-mobile" @click="toggleNav">
        <transition name="fade" mode="out-in">
          <span v-if="navIsVisible">{{ $t("nav.close") }}</span>
          <span v-else>{{ $t("nav.menu") }}</span>
        </transition>
      </div>
    </div>

    <transition name="slide">
      <div class="nav-mobile" v-if="navIsVisible">
        <div class="items">
          <h2>About,</h2>
          <h2>Project,</h2>
          <h2>Contact,</h2>
        </div>

        <div class="nav-bottom">
          <select v-model="$i18n.locale">
            <option value="cs">{{ $t("nav.langCodeCzech") }}</option>
            <option value="en">{{ $t("nav.langCodeEnglish") }}</option>
          </select>

          <AtomIcon name="star" class="icon-small color-orange" />
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import AtomIcon from "./atoms/AtomIcon.vue";
import { ref, watch } from "vue";

const navIsVisible = ref(false);

const toggleNav = () => {
  navIsVisible.value = !navIsVisible.value;
};

watch(navIsVisible, (newVal) => {
  if (newVal) {
    document.body.classList.add("no-scroll");
  } else {
    document.body.classList.remove("no-scroll");
  }
});
</script>

<style lang="scss" scoped>
.container {
  padding-top: $space-32;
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

  p {
    margin-right: $space-24;
  }
}

.menu-mobile {
  display: flex;
  align-items: center;
  outline: none;

  @media (min-width: $media-sm) {
    display: none;
  }
}

.logo {
  display: flex;
  align-items: center;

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
  padding-top: $space-96;
  background: $color-white;
  height: calc(100vh - $menu-height - $space-96);
  width: 100%;
  transition: transform 0.5s ease-in-out;
  z-index: 10;

  .items {
    margin-bottom: $space-96;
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
