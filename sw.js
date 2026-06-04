// Meow Fit — PWA entry point.

import { mountApp } from "./ui.js";
import { store } from "./store.js";

// Mount the UI.
const root = document.getElementById("app");
mountApp(root);

// Re-check daily quests when the tab becomes visible again.
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    store.ensureDailyQuests();
    store.notify();
  }
});

// Register the service worker for offline support.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((err) => {
      console.warn("Meow Fit: service worker registration failed.", err);
    });
  });
}

// Capture the install prompt so we can offer an in-app install button.
let deferredPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  const btn = document.getElementById("install-btn");
  if (btn) btn.hidden = false;
});

document.addEventListener("click", async (ev) => {
  if (ev.target && ev.target.id === "install-btn" && deferredPrompt) {
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    ev.target.hidden = true;
  }
});
