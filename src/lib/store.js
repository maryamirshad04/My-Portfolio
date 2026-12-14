"use client";
// Tiny global store (no extra dependency). Works inside and outside the R3F canvas.
import { useSyncExternalStore } from "react";

const initial = {
  phase: "boot", // boot -> walk -> explore -> site
  progress: 0, // 0..1 walk progress down the aisle
  focus: null, // id of the object the camera is focused on
  panel: null, // { type, data } open overlay panel
  hovered: null, // { id, label, line, x, y }
  basket: [], // ids of things the visitor has inspected
  lightsOff: false, // flicker easter egg
  night: true, // day/night lighting
  sound: false,
  mirrorReal: false, // mirror shows real photo instead of avatar
  sceneReady: false,
  loadProgress: 0,
  ghosts: false,
  lowPower: false,
  toast: null,
};

let state = { ...initial };
const listeners = new Set();

export const store = {
  get: () => state,
  set: (partial) => {
    const next = typeof partial === "function" ? partial(state) : partial;
    state = { ...state, ...next };
    listeners.forEach((l) => l());
  },
  subscribe: (l) => {
    listeners.add(l);
    return () => listeners.delete(l);
  },
};

if (typeof window !== "undefined" && process.env.NODE_ENV !== "production") window.__store = store;

export function useStore(selector = (s) => s) {
  return useSyncExternalStore(
    store.subscribe,
    () => selector(state),
    () => selector(initial)
  );
}

export function addToBasket(id) {
  const s = store.get();
  if (!s.basket.includes(id)) store.set({ basket: [...s.basket, id] });
}

export function openPanel(type, data = null, focus = type) {
  if (type !== "basket") addToBasket(type);
  store.set({ focus, panel: { type, data }, hovered: null });
}

export function closePanel() {
  store.set({ panel: null, focus: null, mirrorReal: false });
}

// Leave the store: unlock scrolling and glide down to the classic portfolio.
export function enterSite(hash = "#about") {
  store.set({ phase: "site", panel: null, focus: null, hovered: null });
  if (typeof document === "undefined") return;
  document.body.classList.remove("locked");
  requestAnimationFrame(() => document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" }));
}

// Back into the store from the site.
export function enterStore() {
  if (typeof window === "undefined") return;
  window.scrollTo({ top: 0, behavior: "smooth" });
  const s = store.get();
  store.set({ phase: s.progress >= 1 ? "explore" : "walk", focus: null });
}
