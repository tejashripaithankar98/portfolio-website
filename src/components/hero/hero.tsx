import { profile } from "@/data/profile";
import { DownloadIcon } from "../icons";
import { SocialLinks } from "../social-links";
import { DotShapes } from "./dot-shapes";
import { StillShape } from "./still-shape";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-name"
      className="mx-auto grid max-w-6xl overflow-x-clip px-5 sm:px-8 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[6fr_5fr] lg:items-center"
    >
      <div className="relative z-10 pt-14 pb-2 sm:pt-20 lg:py-16">
        <h1
          id="hero-name"
          data-hero-name
          className="text-[clamp(3rem,15vw,6.5rem)] leading-[0.95] font-bold tracking-[-0.035em] lg:text-[clamp(5rem,8.4vw,7rem)]"
        >
          {profile.name}
        </h1>
        <p className="mt-6 text-lg font-medium text-balance text-accent sm:text-xl">
          {/* Keep each dot on the line of the word before it. */}
          {profile.title.replaceAll(" ·", "\u00a0·")}
        </p>
        <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-muted sm:text-xl">
          {profile.intro}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            data-intro
            href={profile.resumePath}
            download
            className="btn btn-primary flex min-h-12 items-center gap-2 rounded-md bg-accent px-5 font-semibold text-on-accent"
          >
            <DownloadIcon className="btn-drop size-5" />
            Download Resume
          </a>
          <a
            data-intro
            href="#contact"
            className="btn flex min-h-12 items-center rounded-md border border-control px-5 font-semibold hover:border-accent hover:text-accent"
          >
            Contact Me
          </a>
          <div data-intro>
            <SocialLinks />
          </div>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="relative mx-auto aspect-square w-full max-w-80 sm:max-w-md lg:max-w-none"
      >
        <DotShapes fallback={<StillShape />} />
      </div>
    </section>
  );
}
