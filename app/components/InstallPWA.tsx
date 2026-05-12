"use client";

import { useEffect, useState } from "react";

export default function InstallPWA() {

  const [deferredPrompt, setDeferredPrompt] =
    useState<any>(null);

  const [showInstall, setShowInstall] =
    useState(false);

  useEffect(() => {

    const handler = (e: any) => {

      e.preventDefault();

      setDeferredPrompt(e);

      setShowInstall(true);

    };

    window.addEventListener(
      "beforeinstallprompt",
      handler
    );

    return () => {

      window.removeEventListener(
        "beforeinstallprompt",
        handler
      );

    };

  }, []);

  const handleInstall = async () => {

    if (!deferredPrompt) return;

    deferredPrompt.prompt();

    const choice =
      await deferredPrompt.userChoice;

    if (choice.outcome === "accepted") {

      console.log("PWA installed");

    }

    setDeferredPrompt(null);

    setShowInstall(false);

  };

  if (!showInstall) return null;

  return (

    <button
      onClick={handleInstall}
      className="
        fixed
        bottom-5
        right-5
        z-50
        bg-blue-600
        hover:bg-blue-700
        text-white
        px-5
        py-3
        rounded-2xl
        shadow-xl
        font-semibold
      "
    >
      📲 Install App
    </button>

  );
}