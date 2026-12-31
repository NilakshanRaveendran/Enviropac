"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/** Marks [data-reveal] elements as shown the first time they enter the viewport. */
function useScrollReveal() {
  useEffect(() => {
    document.documentElement.dataset.revealReady = "";

    const io = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, boundingClientRect, target } of entries) {
          // Also show anything already scrolled past, e.g. after a jump to a #hash.
          if (isIntersecting || boundingClientRect.bottom < 0) {
            target.setAttribute("data-shown", "");
            io.unobserve(target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 },
    );

    const scan = (root: ParentNode) => {
      // Nothing animates in behind the intro video, not even late additions.
      if ("intro" in document.documentElement.dataset) return;
      root
        .querySelectorAll("[data-reveal]:not([data-shown])")
        .forEach((el) => io.observe(el));
    };

    // After the intro video the first scan waits for its signal.
    const start = () => scan(document);
    window.addEventListener("intro:done", start, { once: true });
    start();

    // Pick up content added by client-side navigation.
    const mo = new MutationObserver((records) => {
      for (const { addedNodes } of records)
        for (const node of addedNodes)
          if (node instanceof Element && node.parentElement)
            scan(node.parentElement);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("intro:done", start);
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}

/** Smooth wheel scrolling plus smooth in-page anchors. Off for reduced motion. */
function useSmoothScroll() {
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;

    const sync = () => {
      lenis?.destroy();
      lenis = query.matches
        ? null
        : new Lenis({
            autoRaf: true,
            autoToggle: true,
            lerp: 0.1,
            stopInertiaOnNavigate: true,
          });
    };

    const onClick = (event: MouseEvent) => {
      if (!lenis || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest?.("a");
      if (!link?.hash || link.origin !== location.origin || link.pathname !== location.pathname) return;
      const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
      if (!target) return;
      // next/link skips its own (instant) scroll when the event is prevented.
      event.preventDefault();
      history.pushState(null, "", link.hash);
      // Lenis already honours scroll-padding-top; start after an open menu closes.
      setTimeout(() => lenis?.scrollTo(target, { force: true }), 0);
      target.focus({ preventScroll: true });
    };

    sync();
    query.addEventListener("change", sync);
    window.addEventListener("click", onClick, { capture: true });
    return () => {
      lenis?.destroy();
      query.removeEventListener("change", sync);
      window.removeEventListener("click", onClick, { capture: true });
    };
  }, []);
}

export function Motion() {
  useScrollReveal();
  useSmoothScroll();
  return null;
}
