"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

const ANDROID_RE = /^\/android(\/|$)/;

/**
 * Keeps the document theme in sync with the route:
 * `/android/*` → light (`html.theme-light`), everything else → dark.
 * The initial paint is handled by the inline boot script in the layout.
 */
export function ThemeSync() {
  const pathname = usePathname();
  const isAndroid = ANDROID_RE.test(pathname ?? "");

  React.useLayoutEffect(() => {
    const html = document.documentElement;
    html.classList.toggle("theme-light", isAndroid);
    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((meta) =>
        meta.setAttribute("content", isAndroid ? "#f2f5fc" : "#06070a")
      );
  }, [isAndroid]);

  return null;
}
