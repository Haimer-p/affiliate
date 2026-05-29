"use client";

import { useEffect, useState } from "react";

export function usePopupTimer(delayMs: number): boolean {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowPopup(true);
    }, delayMs);

    return () => {
      window.clearTimeout(timer);
    };
  }, [delayMs]);

  return showPopup;
}
