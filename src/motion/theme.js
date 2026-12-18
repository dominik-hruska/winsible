import { gsap, ScrollTrigger, portal } from "./core";

// One palette per "mood". The page background flows between them while
// scrolling, so the sections melt into each other instead of hard cuts.
export const THEMES = {
  light: {
    bg: "#ffffff",
    fg: "#1f222d",
    muted: "#b1aca6",
    accent: "#ff6b00",
    line: "rgba(31, 34, 45, 0.14)",
  },
  dark: {
    bg: "#1f222d",
    fg: "#ffffff",
    muted: "#7f7c79",
    accent: "#ff6b00",
    line: "rgba(255, 255, 255, 0.16)",
  },
  orange: {
    bg: "#ff6b00",
    fg: "#1f222d",
    muted: "rgba(31, 34, 45, 0.62)",
    accent: "#ffffff",
    line: "rgba(31, 34, 45, 0.24)",
  },
  beige: {
    bg: "#e0dedb",
    fg: "#1f222d",
    muted: "#8f8a84",
    accent: "#ff6b00",
    line: "rgba(31, 34, 45, 0.14)",
  },
};

let current = "light";
let metaTheme = null;
let themeTween = null;
let activeSync = null;

// immediate: snap without a tween, even when the mood is already the target
// (a running tween towards it would otherwise keep fading in).
export function applyTheme(name, { immediate = false } = {}) {
  const theme = THEMES[name];
  if (!theme || (name === current && !immediate)) return;
  current = name;

  const root = document.documentElement;
  root.dataset.theme = name;

  const vars = {
    "--bg": theme.bg,
    "--fg": theme.fg,
    "--muted": theme.muted,
    "--accent": theme.accent,
    "--line": theme.line,
  };

  themeTween?.kill();
  themeTween = immediate
    ? (gsap.set(root, vars), null)
    : gsap.to(root, { ...vars, duration: 0.9, ease: "power2.inOut" });

  metaTheme ??= document.querySelector('meta[name="theme-color"]');
  metaTheme?.setAttribute("content", theme.bg);
}

export const currentTheme = () => current;

// Every element with [data-theme] owns the stretch of scroll in which it
// crosses the middle of the viewport. data-theme-start="portal" waits for the
// star portal to fully cover the screen first.
export function createThemeZones(scope) {
  const zones = [...scope.querySelectorAll("[data-theme]")];

  const triggers = zones.map((el) =>
    ScrollTrigger.create({
      trigger: el,
      start:
        el.dataset.themeStart === "portal"
          ? () => (portal.trigger ? portal.trigger.end : "top 50%")
          : "top 50%",
      end: "bottom 50%",
      onToggle: (self) => {
        if (self.isActive) applyTheme(el.dataset.theme);
      },
    })
  );

  // Pick the right mood straight away (e.g. after a reload mid-page or a
  // language switch) without animating through the others.
  const syncNow = () => {
    const active = triggers.find((t) => t.isActive);
    if (active) applyTheme(active.trigger.dataset.theme, { immediate: true });
  };
  activeSync = syncNow;

  return { triggers, syncNow };
}

// Snap to the mood of the section in the middle of the screen right now.
export const syncTheme = () => activeSync?.();
