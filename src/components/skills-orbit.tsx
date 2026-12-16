"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { SkillGroup } from "@/data/profile";
import { skillLogos, type SkillLogo } from "@/data/skill-logos";

/** Rings from the inside out. The last one takes every logo that is left. */
const rings = [
  { radius: 21, seconds: 48, capacity: 7 },
  { radius: 34, seconds: 70, capacity: 12 },
  { radius: 46, seconds: 95, capacity: Infinity },
];

function Logo({ logo, className }: { logo: SkillLogo; className: string }) {
  return (
    <svg className={className}>
      <use href={`/skill-logos.svg#${logo.id}`} />
    </svg>
  );
}

/** Splits the logos across the rings and spaces them evenly around each one. */
function placeLogos(groups: SkillGroup[]) {
  const [, ...logos] = groups.flatMap(({ title, items }) =>
    items
      .filter((name) => skillLogos[name])
      .map((name) => ({ group: title, logo: skillLogos[name] })),
  );
  let start = 0;
  return rings.map(({ capacity, ...ring }) => {
    const onRing = logos.slice(start, start + capacity);
    start += onRing.length;
    return {
      ...ring,
      logos: onRing.map((item, i) => {
        const angle = (i / onRing.length) * Math.PI * 2;
        return {
          ...item,
          left: `${(50 + 50 * Math.cos(angle)).toFixed(2)}%`,
          top: `${(50 + 50 * Math.sin(angle)).toFixed(2)}%`,
        };
      }),
    };
  });
}

/**
 * Logos circling the first skill, beside the full list. Pointing at a category,
 * or pressing it, lights up its logos and stops the motion.
 */
export function SkillsOrbit({ groups }: { groups: SkillGroup[] }) {
  const sky = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const active = hovered ?? pinned;
  const center = skillLogos[groups[0].items[0]];

  useEffect(() => {
    if (!sky.current) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(sky.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[30rem_1fr] lg:gap-14">
      <div
        ref={sky}
        aria-hidden="true"
        data-reveal
        data-paused={!visible || active !== null}
        className="orbit relative mx-auto aspect-square w-full max-w-120 lg:sticky lg:top-24"
      >
        {placeLogos(groups).map(({ radius, seconds, logos }, ring) => (
          <div
            key={radius}
            className="orbit-ring absolute rounded-full border border-dashed border-line"
            style={
              {
                inset: `${50 - radius}%`,
                "--turn": `${seconds}s`,
                "--way": ring % 2 ? "reverse" : "normal",
                "--way-back": ring % 2 ? "normal" : "reverse",
              } as CSSProperties
            }
          >
            {logos.map(({ group, logo, left, top }) => (
              <span
                key={logo.id}
                className="absolute -translate-1/2"
                style={{ left, top }}
              >
                <span
                  className={`orbit-logo grid size-8 place-items-center rounded-full border bg-surface transition-[opacity,border-color] duration-300 sm:size-11 ${
                    active === group ? "border-accent" : "border-line"
                  } ${active && active !== group ? "opacity-15" : ""}`}
                  style={
                    {
                      "--logo-light": logo.light,
                      "--logo-dark": logo.dark,
                    } as CSSProperties
                  }
                >
                  <Logo logo={logo} className="size-4 fill-current sm:size-5.5" />
                </span>
              </span>
            ))}
          </div>
        ))}
        {center && (
          <span className="absolute inset-[40%] grid place-items-center rounded-full bg-accent text-on-accent">
            <Logo logo={center} className="size-3/5 fill-current" />
          </span>
        )}
      </div>

      <ul className="space-y-1">
        {groups.map(({ title, items }) => (
          <li
            key={title}
            data-reveal
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setHovered(title);
            }}
            onPointerLeave={() => setHovered(null)}
            className={`relative rounded-lg px-4 py-2.5 transition-colors ${
              active === title ? "bg-accent-soft" : ""
            }`}
          >
            <h3 className="text-lg font-semibold">
              {/* The button covers the whole row, so all of it can be tapped. */}
              <button
                type="button"
                aria-pressed={pinned === title}
                onClick={() => setPinned(pinned === title ? null : title)}
                className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-lg"
              >
                {title}
              </button>
            </h3>
            <p className="text-muted">{items.join(", ")}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
