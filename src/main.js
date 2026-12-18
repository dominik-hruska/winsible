import { createApp } from "vue";
import "../src/assets/scss/main.scss";
import App from "./App.vue";
import i18n from "./services/i18n";
import { initSmoothScroll, prefersReduced } from "./motion/core";
import { vMagnetic } from "./directives/magnetic";

const root = document.documentElement;

if (prefersReduced()) {
  document.getElementById("boot")?.remove();
} else {
  // The page is one continuous story – always start it from the top.
  history.scrollRestoration = "manual";
  window.scrollTo(0, 0);
  root.classList.add("has-flow");
  initSmoothScroll();
}

// Switching the OS setting mid-visit: start over in the matching mode.
window
  .matchMedia("(prefers-reduced-motion: reduce)")
  .addEventListener("change", () => window.location.reload());

const app = createApp(App);

app.use(i18n);
app.directive("magnetic", vMagnetic);
app.mount("#app");
