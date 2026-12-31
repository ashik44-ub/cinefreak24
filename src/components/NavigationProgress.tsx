"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/**
 * YouTube-style top progress bar + spinner pill.
 * Starts immediately on internal link click / search submit,
 * completes when the route (pathname or search params) changes.
 */
function NavigationProgressInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const firstRender = useRef(true);

  const stopTimers = () => {
    if (timer.current) clearInterval(timer.current);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    timer.current = null;
    hideTimer.current = null;
  };

  const start = () => {
    stopTimers();
    setVisible(true);
    setProgress(12);
    // Trickle towards 90% while the next page loads.
    timer.current = setInterval(() => {
      setProgress((p) => (p >= 90 ? p : p + Math.max(1, (90 - p) * 0.12)));
    }, 180);
    // Safety: never spin forever if navigation is cancelled.
    hideTimer.current = setTimeout(() => {
      stopTimers();
      setVisible(false);
      setProgress(0);
    }, 15000);
  };

  const complete = () => {
    stopTimers();
    setProgress(100);
    hideTimer.current = setTimeout(() => {
      setVisible(false);
      setProgress(0);
    }, 350);
  };

  // Route changed -> finish the bar.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (visible) complete();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, searchParams]);

  // Start on internal navigation clicks and search submits.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as HTMLElement).closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      if (anchor.target && anchor.target !== "_self") return;
      let url: URL;
      try {
        url = new URL(href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      start();
    };
    const onSubmit = () => start();
    document.addEventListener("click", onClick, true);
    document.addEventListener("submit", onSubmit, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("submit", onSubmit, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visible) return null;

  return (
    <>
      {/* Top progress bar */}
      <div
        data-loading-progress="bar"
        className="fixed left-0 top-0 z-[200] h-[3px] bg-accent shadow-[0_0_10px_rgba(245,197,24,0.8)] transition-[width] duration-200 ease-out"
        style={{ width: `${progress}%` }}
        role="progressbar"
        aria-label="Page loading"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
      />
      {/* Spinner pill */}
      <div
        data-loading-progress="spinner"
        className="fixed left-1/2 top-16 z-[200] flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-line bg-panel/95 px-4 py-2 shadow-xl backdrop-blur"
        role="status"
        aria-live="polite"
      >
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-zinc-600 border-t-accent" />
        <span className="text-sm font-semibold text-zinc-100">Loading…</span>
      </div>
    </>
  );
}

export default function NavigationProgress() {
  return (
    <Suspense fallback={null}>
      <NavigationProgressInner />
    </Suspense>
  );
}
