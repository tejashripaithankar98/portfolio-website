"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { whenIdle } from "@/lib/when-idle";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/**
 * All GSAP animation for the page. Sections stay server-rendered and opt in
 * with data attributes. With reduced motion none of this runs, and the page
 * shows its finished state.
 */
export function PageMotion() {
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", (media) => {
      introduceHero();
      const cleanups: (() => void)[] = [];
      // Everything below the hero can wait until the page has settled.
      const cancelIdle = whenIdle(() =>
        media.add(() => {
          cleanups.push(
            revealOnScroll(),
            raiseHeadings(),
            countUp(),
            drawSteps(),
          );
          drawTimeline();
          trackProgress();
        }),
      );
      return () => {
        cancelIdle();
        cleanups.forEach((cleanup) => cleanup());
      };
    });
  });

  return null;
}

/**
 * Calls back once for each group of elements as they scroll into view. One
 * shared observer avoids the layout work of a ScrollTrigger per element.
 */
function onceInView(
  elements: Element[],
  rootMargin: string,
  callback: (arrived: Element[]) => void,
) {
  const observer = new IntersectionObserver(
    (entries) => {
      // Elements already scrolled past count too, after a jump down the page.
      const arrived = entries
        .filter((e) => e.isIntersecting || e.boundingClientRect.bottom < 0)
        .map((e) => e.target);
      arrived.forEach((el) => observer.unobserve(el));
      if (arrived.length) callback(arrived);
    },
    { rootMargin },
  );
  elements.forEach((el) => observer.observe(el));
  return () => observer.disconnect();
}

/** A wave runs through the name, which is never hidden, then the links fade in. */
function introduceHero() {
  const split = SplitText.create("[data-hero-name]", { type: "words,chars" });
  gsap
    .timeline({ onComplete: () => split.revert() })
    .to(split.chars, {
      keyframes: { y: ["0%", "-14%", "0%"], ease: "sine.inOut" },
      duration: 0.7,
      stagger: 0.035,
    })
    .fromTo(
      "[data-intro]",
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        // Leftover inline transforms would block the buttons' CSS lift.
        clearProps: "transform,translate,rotate,scale",
      },
      0.1,
    );
}

/** Matching elements below the screen. Visible ones are left alone: no flicker. */
const belowFold = (selector: string) =>
  gsap.utils
    .toArray<HTMLElement>(selector)
    .filter((el) => el.getBoundingClientRect().top > window.innerHeight);

/** Content fades up, and any tags inside it pop in one after another. */
function revealOnScroll() {
  const below = belowFold("[data-reveal]");
  gsap.set(below, { opacity: 0, y: 28 });
  return onceInView(below, "0px 0px -8% 0px", (arrived) => {
    gsap.to(arrived, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      stagger: 0.07,
      ease: "power3.out",
      clearProps: "opacity,transform",
    });
    arrived.forEach((el, i) => {
      const tags = el.querySelectorAll("[data-tag]");
      if (!tags.length) return;
      gsap.from(tags, {
        opacity: 0,
        scale: 0.6,
        duration: 0.45,
        delay: 0.2 + i * 0.07,
        stagger: 0.035,
        ease: "back.out(2)",
        clearProps: "opacity,transform",
      });
    });
  });
}

/** Section headings rise into place letter by letter. */
function raiseHeadings() {
  const below = belowFold("[data-heading]");
  gsap.set(below, { opacity: 0 });
  return onceInView(below, "0px 0px -8% 0px", (arrived) => {
    for (const heading of arrived) {
      const split = SplitText.create(heading, { type: "words,chars" });
      gsap.set(heading, { clearProps: "opacity" });
      gsap.from(split.chars, {
        opacity: 0,
        yPercent: 70,
        rotation: 8,
        duration: 0.6,
        stagger: 0.03,
        ease: "back.out(1.8)",
        onComplete: () => split.revert(),
      });
    }
  });
}

/** Counts the number inside text like "~83%" up from zero. */
function countUp() {
  return onceInView(belowFold("[data-count]"), "0px 0px -8% 0px", (arrived) => {
    for (const el of arrived) {
      const text = el.textContent;
      const number = text.match(/\d+/)?.[0];
      if (!number) continue;
      const counter = { value: 0 };
      gsap.to(counter, {
        value: Number(number),
        duration: 1.4,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = text.replace(
            number,
            String(Math.round(counter.value)),
          );
        },
      });
    }
  });
}

/** The "How I work" steps appear in order, joined by a growing line. */
function drawSteps() {
  const below = belowFold("[data-steps]");
  const drawings = new Map<Element, gsap.core.Timeline>();
  for (const list of below) {
    const drawing = gsap.timeline({ paused: true });
    list.querySelectorAll("li").forEach((step, i) => {
      const at = i * 0.45;
      drawing
        .from(
          step.querySelector("[data-step-dot]"),
          { scale: 0, duration: 0.45, ease: "back.out(1.8)" },
          at,
        )
        .from(
          step.querySelector("[data-step-text]"),
          { opacity: 0, y: 12, duration: 0.5, ease: "power3.out" },
          at + 0.1,
        )
        .from(
          step.querySelector("[data-step-line]"),
          { scale: 0, duration: 0.4, ease: "power1.inOut" },
          at + 0.25,
        );
    });
    drawings.set(list, drawing);
  }
  return onceInView(below, "0px 0px -20% 0px", (arrived) =>
    arrived.forEach((list) => drawings.get(list)?.play()),
  );
}

/** A line under the navbar shows how far down the page you are. */
function trackProgress() {
  gsap.fromTo(
    "[data-progress]",
    { scaleX: 0 },
    { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } },
  );
}

/** The line follows the reader down, and each dot lights up as it passes. */
function drawTimeline() {
  gsap.from("[data-timeline-line]", {
    scaleY: 0,
    ease: "none",
    scrollTrigger: {
      trigger: "[data-timeline]",
      start: "top 60%",
      end: "bottom 60%",
      scrub: 0.5,
    },
  });
  for (const dot of gsap.utils.toArray<HTMLElement>("[data-timeline-dot]")) {
    gsap.from(dot, {
      scale: 0.4,
      opacity: 0.4,
      duration: 0.4,
      ease: "back.out(3)",
      scrollTrigger: {
        trigger: dot,
        start: "top 60%",
        toggleActions: "play none none reverse",
      },
    });
  }
}
