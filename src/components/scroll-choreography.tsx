"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Progressive enhancement fallback for browsers without native CSS scroll-driven
 * animations (`animation-timeline: view()` / `scroll()`). Respects `prefers-reduced-motion`.
 */
export function ScrollChoreography() {
  const pathname = usePathname();

  useEffect(() => {
    const header = document.getElementById("site-header");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const supportsTimeline =
      typeof CSS !== "undefined" &&
      CSS.supports("(animation-timeline: view()) and (animation-range: entry)") &&
      CSS.supports("(animation-timeline: scroll()) and (animation-range: 0% 100%)");

    const onScroll = () => {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-reveal]"));
    if (!targets.length || reduced || supportsTimeline) {
      targets.forEach((el) => el.classList.remove("scroll-fallback-pending", "is-visible"));
      return () => window.removeEventListener("scroll", onScroll);
    }

    targets.forEach((el) => el.classList.add("scroll-fallback-pending"));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            target.classList.add("is-visible");
            target.classList.remove("scroll-fallback-pending");
            observer.unobserve(target);
          }
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" },
    );

    targets.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
