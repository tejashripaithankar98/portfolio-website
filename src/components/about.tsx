import Image from "next/image";
import type { ReactNode } from "react";
import { profile, type StepName } from "@/data/profile";
import photo from "@/data/tejashri-paithankar.jpg";
import { Section } from "./section";

const stepIcons: Record<StepName, ReactNode> = {
  api: <path d="M8 7H4v10h4M16 7h4v10h-4M9 12h6" />,
  build: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M9 9v11" />
    </>
  ),
  test: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  release: <path d="M12 20V5M6 11l6-6 6 6" />,
};

/**
 * Steps joined by a line: down the page on phones, across it on wider screens.
 * PageMotion draws it one step at a time.
 */
function Steps() {
  const { label, steps } = profile.about.process;
  return (
    <ol
      aria-label={label}
      data-steps
      className="mt-10 grid gap-7 md:mt-12 md:grid-cols-4 md:gap-0"
    >
      {steps.map(({ name, title, text }) => (
        <li
          key={name}
          className="group relative flex gap-4.5 md:block md:pr-6"
        >
          <span
            data-step-dot
            className="grid size-12 shrink-0 place-items-center rounded-full bg-accent text-on-accent md:mb-4"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="size-6"
            >
              {stepIcons[name]}
            </svg>
          </span>
          <span
            aria-hidden="true"
            data-step-line
            className="absolute top-14 -bottom-5 left-[22.5px] w-[3px] origin-top-left bg-accent group-last:hidden md:top-[22.5px] md:right-2 md:bottom-auto md:left-14 md:h-[3px] md:w-auto"
          />
          <div data-step-text>
            <h3 className="text-xl font-semibold">{title}</h3>
            <p className="mt-1 text-muted">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function About() {
  const { heading, intro, facts } = profile.about;
  return (
    <Section id="about" heading={heading}>
      <div
        data-reveal
        className="grid items-center gap-7 md:grid-cols-[auto_1fr] md:gap-12"
      >
        <Image
          src={photo}
          alt={`Portrait of ${profile.name}`}
          sizes="150px"
          className="aspect-square w-37.5 rounded-[58%_42%_45%_55%/48%_56%_44%_52%] object-cover object-[50%_8%]"
        />
        <p className="max-w-[78ch] text-lg leading-relaxed">{intro}</p>
      </div>

      <Steps />

      <dl className="mt-10 grid gap-x-8 gap-y-5 border-t border-line pt-7 sm:grid-cols-3 md:mt-12">
        {facts.map(({ value, label }) => (
          <div key={label} data-reveal className="flex flex-col-reverse justify-end">
            <dt className="text-muted">{label}</dt>
            <dd
              data-count
              className="font-display text-4xl font-semibold text-accent"
            >
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
