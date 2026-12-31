"use client";

import { useEffect, useRef } from "react";
import { ADS } from "@/lib/ads-config";

/**
 * Adsterra iframe banner (728x90 / 468x60 / 300x250).
 * Each banner runs inside its own srcDoc iframe so the global
 * `atOptions` of one unit never overwrites another unit on the
 * same page (header + footer + movie banners coexist).
 */
export function AdBanner({
  slot,
  className = "",
}: {
  slot: "headerBanner" | "footerBanner" | "movieBanner";
  className?: string;
}) {
  const cfg = ADS[slot];
  if (!cfg.key) return null;
  const srcDoc = `<!DOCTYPE html><html><head><style>body{margin:0;display:flex;justify-content:center}</style></head><body><script>atOptions={'key':'${cfg.key}','format':'iframe','height':${cfg.height},'width':${cfg.width},'params':{}};</script><script src="https://www.highperformanceformat.com/${cfg.key}/invoke.js"></script></body></html>`;
  return (
    <div
      className={`mx-auto flex justify-center overflow-hidden ${className}`}
      aria-label="Advertisement"
    >
      <iframe
        title="Advertisement"
        srcDoc={srcDoc}
        width={cfg.width}
        height={cfg.height}
        style={{ border: 0, maxWidth: "100%" }}
        scrolling="no"
      />
    </div>
  );
}

/** Adsterra Native Banner (home / browse grids). */
export function AdNative({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scriptSrc, containerId } = ADS.native;

  useEffect(() => {
    if (!scriptSrc || !containerId || !ref.current) return;
    if (ref.current.querySelector("script")) return;
    const s = document.createElement("script");
    s.async = true;
    s.dataset.cfasync = "false";
    s.src = scriptSrc;
    ref.current.appendChild(s);
  }, [scriptSrc, containerId]);

  if (!scriptSrc || !containerId) return null;
  return (
    <div ref={ref} className={className} aria-label="Advertisement">
      <div id={containerId} />
    </div>
  );
}

/** Popunder + Social Bar loaders (render once in root layout). */
export function AdScripts() {
  useEffect(() => {
    for (const src of [ADS.popunderSrc, ADS.socialBarSrc]) {
      if (!src) continue;
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const s = document.createElement("script");
      s.src = src;
      s.dataset.cfasync = "false";
      document.body.appendChild(s);
    }
  }, []);
  return null;
}
