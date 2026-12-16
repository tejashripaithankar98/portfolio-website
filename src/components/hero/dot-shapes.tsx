"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { whenIdle } from "@/lib/when-idle";

/** False without WebGL 2, or when it would run in software and stutter. */
function hasFastWebGL() {
  const gl = document
    .createElement("canvas")
    .getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return gl !== null;
}

/** Swaps the still drawing for the Three.js scene once the page is idle. */
export function DotShapes({ fallback }: { fallback: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const host = container.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!host) return;

    let cancelled = false;
    let stop: (() => void) | undefined;
    let cancelIdle: (() => void) | undefined;

    const halt = () => {
      stop?.();
      stop = undefined;
      setLive(false);
    };

    const start = async () => {
      if (cancelled || stop || reducedMotion.matches) return;
      if (!hasFastWebGL()) return;
      try {
        const { createDotScene } = await import("./dot-scene");
        if (cancelled || stop || reducedMotion.matches) return;
        stop = createDotScene(host, halt);
        setLive(true);
      } catch {
        // The scene failed to load or start: keep the still drawing.
      }
    };

    const schedule = () => {
      cancelIdle = whenIdle(start);
    };

    const onMotionChange = () => (reducedMotion.matches ? halt() : start());

    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    reducedMotion.addEventListener("change", onMotionChange);

    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      reducedMotion.removeEventListener("change", onMotionChange);
      cancelIdle?.();
      stop?.();
    };
  }, []);

  return (
    <>
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${live ? "opacity-0" : ""}`}
      >
        {fallback}
      </div>
      <div
        ref={container}
        data-scene={live ? "live" : "still"}
        className={`absolute inset-0 transition-opacity duration-700 ${live ? "" : "opacity-0"}`}
      />
    </>
  );
}
