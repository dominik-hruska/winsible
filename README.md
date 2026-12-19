# Winsible

Bilingual (Czech and English) website of Winsible, a PR agency: who they are, their services and selected clients, told as one continuous scroll.

**Live site:** https://winsible.netlify.app

![Winsible homepage](docs/preview.webp)

## Stack

Vue 3, Vite, vue-i18n, GSAP, Lenis, SCSS. Deployed on Netlify.

## What's inside

- Scroll-driven animation with GSAP and Lenis smooth scrolling. Components clean up their animations with `gsap.context`.
- Respects `prefers-reduced-motion`: smooth scrolling is turned off, and switching the system setting during a visit reloads the page in the matching mode (`src/main.js`).
- Custom cursor (`src/components/Cursor.vue`) and a `v-magnetic` directive for buttons that follow the pointer (`src/directives/magnetic.js`).
- Czech and English copy in one JSON file per section (`src/locales`), with an animated language switch (`src/motion/localeSwitch.js`).

## Run locally

```bash
yarn install
yarn dev       # development server
yarn build     # production build in dist/
yarn preview   # serve the production build
```

---

© Dominik Hruška. All rights reserved. The Winsible brand, copy and client logos belong to their owners.
