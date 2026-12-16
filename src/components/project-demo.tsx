"use client";

import {
  useState,
  type ComponentType,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import {
  callSample,
  chatSample,
  kpiSample,
  reportSample,
  shopSample,
  waitSeconds,
} from "@/data/demo-samples";
import type { DemoName } from "@/data/profile";
import { usePlayback } from "@/lib/use-playback";

const buttonClass =
  "min-h-9 cursor-pointer rounded-md border px-3 text-sm transition-colors pointer-coarse:min-h-11";

/** A row of buttons where one is always selected. */
function Choices({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string;
  options: { text: string; lang?: string }[];
  selected: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-1.5">
      {options.map(({ text, lang }, i) => (
        <button
          key={text}
          type="button"
          lang={lang}
          aria-pressed={i === selected}
          onClick={() => onSelect(i)}
          className={`${buttonClass} ${
            i === selected
              ? "border-accent bg-accent text-on-accent"
              : "border-control hover:border-accent"
          }`}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

function ReplayButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${buttonClass} border-control hover:border-accent motion-reduce:hidden`}
    >
      Replay
    </button>
  );
}

const answerWords = chatSample.answer.split(" ");
const WORD_MS = 80;
/** The demo squeezes the old wait into a few seconds. Both bars share the scale. */
const MS_PER_SECOND = 72;
const waitSteps = Math.round((waitSeconds.after * MS_PER_SECOND) / WORD_MS);

/** An answer streams in while two bars compare the wait before and after. */
function StreamDemo() {
  const { ref, step, run, replay } = usePlayback<HTMLDivElement>(
    waitSteps + answerWords.length,
    WORD_MS,
  );
  const shown = step - waitSteps;
  return (
    <div ref={ref} className="flex h-full flex-col gap-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ReplayButton onClick={replay} />
        <p className="ml-auto rounded-xl rounded-br-sm bg-accent px-3 py-1.5 text-on-accent">
          {chatSample.question}
        </p>
      </div>
      <p className="relative grow">
        {shown <= 0 && <span className="absolute text-muted">Thinking…</span>}
        {/* Words keep their place while hidden, so nothing shifts. */}
        {answerWords.map((word, i) => (
          <span key={i} className={i < shown ? "" : "invisible"}>
            {word}{" "}
          </span>
        ))}
      </p>
      <dl className="space-y-1.5">
        {(["before", "after"] as const).map((when) => (
          <div key={when} className="flex items-center gap-2">
            <dt className="w-12 capitalize">{when}</dt>
            <dd className="flex grow items-center gap-2">
              <span className="grow">
                <span
                  key={run}
                  className={`demo-bar block h-2 rounded-full ${when === "after" ? "bg-accent" : "bg-control"}`}
                  style={{
                    width: `${(waitSeconds[when] / waitSeconds.before) * 100}%`,
                    animationDuration: `${waitSeconds[when] * MS_PER_SECOND}ms`,
                    animationPlayState: run || step ? "running" : "paused",
                  }}
                />
              </span>
              <span className="w-10 text-right">~{waitSeconds[when]}s</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Contacts get called one by one: two steps each, calling and then done. */
function CallsDemo() {
  const { results, title } = callSample;
  const { ref, step, replay } = usePlayback<HTMLDivElement>(
    results.length * 2,
    450,
  );
  return (
    <div ref={ref} className="flex h-full flex-col">
      <div className="flex min-h-9 items-center justify-between gap-2 pb-2">
        <p className="font-semibold">{title}</p>
        <div className="flex items-center gap-3">
          <p className="whitespace-nowrap text-muted">
            {Math.floor(step / 2)} of {results.length} done
          </p>
          <ReplayButton onClick={replay} />
        </div>
      </div>
      <ul className="flex grow flex-col">
        {results.map((result, i) => {
          const done = step >= i * 2 + 2;
          const calling = step === i * 2 + 1;
          return (
            <li
              key={i}
              className="flex grow items-center justify-between border-t border-line"
            >
              Contact {i + 1}
              <span
                className={
                  done
                    ? "font-semibold text-accent"
                    : calling
                      ? "font-semibold"
                      : "text-muted"
                }
              >
                {done ? result : calling ? "Calling…" : "Waiting"}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** A product card in three languages. Arabic flips the layout. */
function LanguagesDemo() {
  const [selected, setSelected] = useState(0);
  const [added, setAdded] = useState(false);
  const shop = shopSample[selected];
  return (
    <div className="flex h-full flex-col gap-3">
      <Choices
        label="Store language"
        options={shopSample.map(({ label, lang }) => ({ text: label, lang }))}
        selected={selected}
        onSelect={setSelected}
      />
      <div
        lang={shop.lang}
        dir={shop.dir}
        className="flex grow items-center gap-4"
      >
        <div className="grid size-24 shrink-0 place-items-center rounded-lg bg-accent-soft">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-12 fill-accent">
            <path d="M8 3 3 6l2 5 2-1v11h10V10l2 1 2-5-5-3a4 4 0 0 1-8 0Z" />
          </svg>
        </div>
        <div>
          <p className="text-base font-semibold">{shop.product}</p>
          <p className="text-muted">{shop.stock}</p>
          <button
            type="button"
            aria-pressed={added}
            onClick={() => setAdded(!added)}
            className={`${buttonClass} mt-2 border-accent font-semibold ${
              added ? "text-accent" : "bg-accent text-on-accent"
            }`}
          >
            {added ? shop.added : shop.add}
          </button>
        </div>
      </div>
    </div>
  );
}

const ARROWS: Record<string, [number, number]> = {
  ArrowLeft: [-6, 0],
  ArrowRight: [6, 0],
  ArrowUp: [0, -8],
  ArrowDown: [0, 8],
};

/** Keeps the whole pin inside the map. Its tip marks the spot. */
const keepInside = (x: number, y: number) => ({
  x: Math.min(93, Math.max(7, x)),
  y: Math.min(97, Math.max(30, y)),
});

/** A report pin that moves to where the map is clicked. */
function MapDemo() {
  const [selected, setSelected] = useState(0);
  const [pin, setPin] = useState({ x: 52, y: 62 });
  const report = reportSample[selected];

  const place = (event: MouseEvent<HTMLButtonElement>) => {
    if (!event.detail) return; // Pressed with the keyboard: no position.
    const box = event.currentTarget.getBoundingClientRect();
    setPin(
      keepInside(
        ((event.clientX - box.left) / box.width) * 100,
        ((event.clientY - box.top) / box.height) * 100,
      ),
    );
  };

  const nudge = (event: KeyboardEvent) => {
    const move = ARROWS[event.key];
    if (!move) return;
    event.preventDefault();
    setPin(({ x, y }) => keepInside(x + move[0], y + move[1]));
  };

  return (
    <div className="flex h-full flex-col gap-3">
      <Choices
        label="Report type"
        options={reportSample.map(({ label }) => ({ text: label }))}
        selected={selected}
        onSelect={setSelected}
      />
      <button
        type="button"
        aria-label={`Sample map with a ${report.label.toLowerCase()} report. Use the arrow keys to move it.`}
        onClick={place}
        onKeyDown={nudge}
        className="relative grow cursor-crosshair overflow-hidden rounded-lg bg-bg"
      >
        <svg
          viewBox="0 0 320 140"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 size-full fill-none stroke-line stroke-5"
        >
          <path d="M-5 46 325 30M-5 108 325 92M70-5 92 145M236-5 252 145M150 40 165 145" />
        </svg>
        <svg
          viewBox="0 0 32 42"
          aria-hidden="true"
          className="absolute h-10.5 w-8 -translate-x-1/2 -translate-y-full transition-[left,top] duration-300 motion-reduce:transition-none"
          style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
        >
          <path
            d="M16 42C6 30 1 23 1 15.500a15 15 0 0 1 30 0C31 23 26 30 16 42Z"
            className="fill-accent"
          />
          <path
            d={report.icon}
            transform="translate(7 6.500) scale(.75)"
            className="fill-on-accent"
          />
        </svg>
      </button>
    </div>
  );
}

/** The same dashboard as each of the three roles sees it. */
function ChartsDemo() {
  const [selected, setSelected] = useState(0);
  const { title, bars } = kpiSample[selected];
  return (
    <div className="flex h-full flex-col gap-3">
      <Choices
        label="Dashboard role"
        options={kpiSample.map(({ role }) => ({ text: role }))}
        selected={selected}
        onSelect={setSelected}
      />
      <p aria-live="polite" className="font-semibold">
        {title}
      </p>
      <div
        aria-hidden="true"
        className="flex grow items-end gap-2.5 border-b-2 border-line"
      >
        {bars.map((height, i) => (
          <span
            key={i}
            className={`grow rounded-t transition-[height] duration-500 motion-reduce:transition-none ${
              i === bars.length - 1 ? "bg-accent" : "bg-control"
            }`}
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
    </div>
  );
}

const demos: Record<DemoName, { Demo: ComponentType; hint: string }> = {
  stream: { Demo: StreamDemo, hint: "Time until the first words appear." },
  calls: { Demo: CallsDemo, hint: "Call statuses update live." },
  languages: { Demo: LanguagesDemo, hint: "Try Arabic to flip the layout." },
  map: { Demo: MapDemo, hint: "Tap the map to move the report." },
  charts: { Demo: ChartsDemo, hint: "Switch roles to change the view." },
};

/** A small working demo of what a project does, with made-up content. */
export function ProjectDemo({ name }: { name: DemoName }) {
  const { Demo, hint } = demos[name];
  return (
    <figure className="bg-accent-soft p-4 sm:p-5">
      <div className="h-64 rounded-xl border border-line bg-surface p-4 text-sm">
        <Demo />
      </div>
      <figcaption className="mt-3 text-sm">
        Demo with sample data. {hint}
      </figcaption>
    </figure>
  );
}
