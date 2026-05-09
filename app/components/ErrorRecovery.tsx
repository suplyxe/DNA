"use client";

import { useEffect } from "react";

const RECOVERY_KEY = "dna-runtime-recovery-attempted";

function isRecoverableRuntimeError(message: string) {
  return [
    "__webpack_modules__",
    "ChunkLoadError",
    "Loading chunk",
    "moduleId",
    "webpack"
  ].some((pattern) => message.includes(pattern));
}

async function clearBrowserCaches() {
  if (!("caches" in window)) {
    return;
  }

  const cacheNames = await window.caches.keys();
  await Promise.all(cacheNames.map((cacheName) => window.caches.delete(cacheName)));
}

export function ErrorRecovery() {
  useEffect(() => {
    function recover(message: string) {
      if (!isRecoverableRuntimeError(message)) {
        return;
      }

      if (window.sessionStorage.getItem(RECOVERY_KEY) === "true") {
        return;
      }

      window.sessionStorage.setItem(RECOVERY_KEY, "true");
      clearBrowserCaches().finally(() => window.location.reload());
    }

    function handleError(event: ErrorEvent) {
      recover(event.message || event.error?.message || "");
    }

    function handleUnhandledRejection(event: PromiseRejectionEvent) {
      const reason = event.reason;
      recover(typeof reason === "string" ? reason : reason?.message || "");
    }

    window.addEventListener("error", handleError);
    window.addEventListener("unhandledrejection", handleUnhandledRejection);

    return () => {
      window.removeEventListener("error", handleError);
      window.removeEventListener("unhandledrejection", handleUnhandledRejection);
    };
  }, []);

  return null;
}
