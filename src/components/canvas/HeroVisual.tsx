"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { hasWebGL } from "@/lib/webgl";

// three.js is only downloaded on the client, after the page is interactive.
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

/** Static stand-in: used before the scene loads and whenever 3D is not suitable. */
function Poster() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="poster-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#00e5ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="150" r="130" fill="url(#poster-glow)" />
      <g fill="#00e5ff">
        {Array.from({ length: 11 }).map((_, r) =>
          Array.from({ length: 17 }).map((__, c) => {
            const x = 40 + c * 20;
            // Rounded: server and browser Math.sin can differ in the last digits,
            // which would otherwise cause a hydration mismatch.
            const y = Math.round((90 + r * 12 + Math.sin(c * 0.7 + r * 0.4) * 8) * 10) / 10;
            return <circle key={`${r}-${c}`} cx={x} cy={y} r="1.4" opacity="0.7" />;
          })
        )}
      </g>
    </svg>
  );
}

/**
 * Decorative hero visual. Renders the poster first (so it costs nothing for
 * first paint), then upgrades to the R3F scene only when:
 *  - the visitor has not asked for reduced motion,
 *  - WebGL is available,
 *  - the device is not obviously low-powered.
 * It pauses rendering while scrolled out of view and falls back to the poster
 * if the GL context is lost.
 */
export function HeroVisual() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"poster" | "scene">("poster");
  const [small, setSmall] = useState(false);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lowPower =
      (navigator.hardwareConcurrency ?? 8) <= 2 ||
      ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 2;

    let idleId: number | undefined;
    let timerId: ReturnType<typeof setTimeout> | undefined;

    const cancelPending = () => {
      window.removeEventListener("load", scheduleScene);
      if (idleId !== undefined) window.cancelIdleCallback?.(idleId);
      if (timerId !== undefined) clearTimeout(timerId);
      idleId = timerId = undefined;
    };

    // Download and start three.js only after the page has loaded and the main
    // thread is idle, so it cannot compete with first paint or interactivity.
    const startScene = () => setMode("scene");
    const scheduleScene = () => {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(startScene, { timeout: 2500 });
      } else {
        timerId = setTimeout(startScene, 1200);
      }
    };

    const decide = () => {
      cancelPending();
      setSmall(window.matchMedia("(max-width: 767px)").matches);
      if (reduced.matches || lowPower || !hasWebGL()) {
        setMode("poster");
      } else if (document.readyState === "complete") {
        scheduleScene();
      } else {
        window.addEventListener("load", scheduleScene, { once: true });
      }
    };
    decide();
    reduced.addEventListener("change", decide);
    return () => {
      cancelPending();
      reduced.removeEventListener("change", decide);
    };
  }, []);

  useEffect(() => {
    const node = wrapperRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapperRef} aria-hidden="true" className="absolute inset-0">
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          mode === "scene" && ready ? "opacity-0" : "opacity-100"
        }`}
      >
        <Poster />
      </div>
      {mode === "scene" ? (
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            ready ? "opacity-100" : "opacity-0"
          }`}
        >
          <HeroScene
            small={small}
            active={active}
            onReady={() => setReady(true)}
            onContextLost={() => {
              setReady(false);
              setMode("poster");
            }}
          />
        </div>
      ) : null}
    </div>
  );
}
