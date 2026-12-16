import Image from "next/image";
import { profile } from "@/data/profile";
import { RichText } from "./rich-text";
import { Section } from "./section";

export function Experience() {
  const { heading, jobs } = profile.experience;
  return (
    <Section id="experience" heading={heading}>
      <div data-timeline className="relative">
        <div aria-hidden="true" className="absolute inset-y-2 left-[5px] w-0.5 bg-line">
          <div data-timeline-line className="size-full origin-top bg-accent" />
        </div>
        <ol className="space-y-14">
          {jobs.map((job) => (
            <li
              key={job.company}
              className="relative grid gap-x-12 gap-y-5 pl-9 lg:grid-cols-[16rem_1fr] lg:pl-12"
            >
              <span
                aria-hidden="true"
                data-timeline-dot
                className="absolute top-2 left-0 size-3 rounded-full bg-accent ring-4 ring-bg"
              />
              <div data-reveal className="lg:sticky lg:top-24 lg:self-start">
                {/* White in both themes: the logos are drawn for a light background. */}
                {job.logo && (
                  <span className="mb-4 inline-flex h-16 items-center rounded-lg border border-line bg-white px-4">
                    <Image
                      {...job.logo}
                      alt=""
                      className={job.logo.width > job.logo.height * 2 ? "h-10 w-auto" : "h-12 w-auto"}
                    />
                  </span>
                )}
                <h3 className="text-2xl font-semibold tracking-tight">
                  {job.company}
                </h3>
                <p className="mt-1 font-medium">{job.role}</p>
                <p className="mt-1 text-muted">
                  {job.period}, {job.location}
                </p>
              </div>
              <div className="max-w-[68ch] leading-relaxed text-muted">
                {job.summary && (
                  <p data-reveal className="mb-5">
                    <RichText text={job.summary} />
                  </p>
                )}
                <ul className="list-disc space-y-3 pl-5 marker:text-accent">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} data-reveal>
                      <RichText text={bullet} />
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
