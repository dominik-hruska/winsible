import { createApp } from "vue";
import "../src/assets/scss/main.scss";
import App from "./App.vue";
import i18n from "./services/i18n";

const app = createApp(App);

app.use(i18n);
app.mount("#app");
