import { profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "./icons";

const links = [
  { label: "GitHub", href: profile.links.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: profile.links.linkedin, Icon: LinkedInIcon },
];

export function SocialLinks() {
  return (
    <ul className="flex gap-1">
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} profile (opens in a new tab)`}
            className="btn grid size-12 place-items-center rounded-md text-muted hover:text-ink"
          >
            <Icon className="btn-pop size-6" />
          </a>
        </li>
      ))}
    </ul>
  );
}
