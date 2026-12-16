import { profile } from "@/data/profile";
import { SocialLinks } from "./social-links";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-8 sm:px-8 xl:pr-28 min-[1440px]:pr-8">
        <div>
          <p className="font-display text-lg font-semibold">{profile.name}</p>
          <p className="text-muted">{profile.title}</p>
        </div>
        <SocialLinks />
      </div>
    </footer>
  );
}
