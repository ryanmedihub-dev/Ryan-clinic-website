"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const META_PIXEL_ID = "1514384740785899";

/**
 * Tracks client-side App Router route changes for Meta Pixel 1514384740785899.
 * Skips the initial mount because the base Pixel snippet in PublicLayout
 * already fires the initial PageView event.
 */
export default function MetaPixelPageView() {
  const pathname = usePathname();
  const lastTrackedPathRef = useRef(pathname);

  useEffect(() => {
    if (!pathname || pathname === lastTrackedPathRef.current) {
      return;
    }
    lastTrackedPathRef.current = pathname;

    if (typeof window !== "undefined" && typeof window.fbq === "function") {
      window.fbq("trackSingle", META_PIXEL_ID, "PageView");
    }
  }, [pathname]);

  return null;
}
