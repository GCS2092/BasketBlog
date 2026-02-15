"use client";

import { useEffect } from "react";

export default function PWAInstall() {
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
      return;
    }

    const registerSW = async () => {
      try {
        const reg = await navigator.serviceWorker.register("/sw.js", {
          scope: "/",
        });
        reg.update();
      } catch {
        // Échec silencieux (ex. pas en HTTPS ou SW non supporté)
      }
    };

    registerSW();
  }, []);

  return null;
}
