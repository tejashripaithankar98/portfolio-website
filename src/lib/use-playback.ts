import { useEffect, useRef, useState } from "react";

/**
 * Counts from 0 to `steps` once the element scrolls into view, and again on
 * `replay`. Without scripts or with reduced motion it stays at the last step.
 */
export function usePlayback<T extends Element>(steps: number, stepMs: number) {
  const ref = useRef<T>(null);
  const [step, setStep] = useState(steps);
  const [run, setRun] = useState(0);

  const replay = () => {
    setStep(0);
    setRun((n) => n + 1);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setStep(0);
        if (!entry.isIntersecting) return;
        setRun(1);
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!run) return;
    let next = 0;
    const timer = setInterval(() => {
      next += 1;
      setStep(next);
      if (next >= steps) clearInterval(timer);
    }, stepMs);
    return () => clearInterval(timer);
  }, [run, steps, stepMs]);

  return { ref, step, run, replay };
}
