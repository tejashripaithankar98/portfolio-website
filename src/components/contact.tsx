import { profile } from "@/data/profile";
import { CopyEmail } from "./copy-email";
import { DownloadIcon, GitHubIcon, LinkedInIcon } from "./icons";
import { QuickChat } from "./quick-chat";
import { Section } from "./section";

const links = [
  { label: "GitHub", href: profile.links.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: profile.links.linkedin, Icon: LinkedInIcon },
  {
    label: "Download resume (PDF)",
    href: profile.resumePath,
    Icon: DownloadIcon,
    download: true,
  },
];

export function Contact() {
  const { heading, intro } = profile.contact;
  return (
    <Section id="contact" heading={heading} aside={<QuickChat />}>
      <p
        data-reveal
        className="-mt-3 max-w-[55ch] text-lg text-balance text-muted sm:-mt-6 sm:text-xl"
      >
        {intro}
      </p>

      <p data-reveal className="mt-6">
        <a
          href={`mailto:${profile.email}`}
          className="font-medium wrap-anywhere text-accent underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-accent sm:text-lg"
        >
          {profile.email}
        </a>
      </p>

      <ul data-reveal className="mt-6 flex flex-wrap gap-3">
        <li>
          <CopyEmail email={profile.email} />
        </li>
        {links.map(({ label, href, Icon, download }) => (
          <li key={label}>
            <a
              href={href}
              {...(download
                ? { download: true }
                : { target: "_blank", rel: "noopener noreferrer" })}
              className="btn flex min-h-12 items-center gap-2.5 rounded-md border border-line bg-surface px-4 font-medium hover:border-accent hover:text-accent"
            >
              <Icon className={`${download ? "btn-drop" : "btn-pop"} size-5`} />
              {label}
              {!download && (
                <span className="sr-only">(opens in a new tab)</span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
