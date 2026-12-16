import { profile } from "@/data/profile";
import { Section } from "./section";

const card = "rounded-2xl border border-line bg-surface";

function GraduationCap() {
  return (
    <svg viewBox="0 0 100 80" aria-hidden="true" className="w-14 shrink-0 sm:w-16">
      <path d="M24 40v20c8 10 44 10 52 0V40L50 52Z" className="fill-accent-deep" />
      <path d="M50 10 96 32 50 54 4 32Z" className="fill-accent" />
      <path d="M50 32 84 38v24" strokeWidth="3" className="fill-none stroke-gold" />
      <path d="M80 60h8l2 15H78Z" className="fill-gold" />
    </svg>
  );
}

function AwardBadge({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 48 60"
      aria-hidden="true"
      strokeWidth="3"
      strokeLinejoin="round"
      strokeLinecap="round"
      className={`shrink-0 stroke-accent ${className}`}
    >
      <path d="m14 36-4 20 14-7 14 7-4-20" className="fill-accent-soft" />
      <circle cx="24" cy="22" r="19" className="fill-surface" />
      <path
        d="m24 12 2.900 6.400 7 .8-5.200 4.700 1.500 6.900-6.200-3.500-6.200 3.500 1.500-6.900-5.200-4.700 7-.8Z"
        strokeWidth="1"
        className="fill-gold stroke-gold"
      />
    </svg>
  );
}

export function Education() {
  const { heading, degrees, awards } = profile.education;
  const [topAward, ...otherAwards] = awards;
  return (
    <Section id="education" heading={heading}>
      <h3 className="sr-only">Education</h3>
      <ul className="grid gap-5 md:grid-cols-2">
        {degrees.map((item) => (
          <li
            key={item.degree}
            data-reveal
            className={`flex items-center gap-5 p-6 sm:px-7 ${card}`}
          >
            <GraduationCap />
            <div>
              <p className="font-display text-xl font-semibold">{item.degree}</p>
              <p className="text-muted">{item.school}</p>
              <p className="text-muted">
                {item.period}, {item.result}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <h3 className="mt-11 mb-4 text-2xl font-semibold">Awards</h3>
      <ul className="grid gap-5 md:grid-cols-2">
        <li
          data-reveal
          className="flex min-h-60 flex-col justify-between gap-6 rounded-2xl bg-accent-soft p-7 sm:p-8"
          style={{ gridRow: `span ${otherAwards.length || 1}` }}
        >
          <AwardBadge className="w-14" />
          <div>
            <p className="mb-1.5 font-display text-4xl font-semibold tracking-tight">
              {topAward.name}
            </p>
            <p className="text-muted">{topAward.by}</p>
            <p className="text-muted">{topAward.when}</p>
          </div>
        </li>
        {otherAwards.map((award) => (
          <li
            key={award.name + award.when}
            data-reveal
            className={`flex items-center gap-5 p-5 sm:px-7 ${card}`}
          >
            <AwardBadge className="w-10" />
            <div>
              <p className="font-display text-xl font-semibold">{award.name}</p>
              <p className="text-muted">{award.by}</p>
              <p className="text-muted">{award.when}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
