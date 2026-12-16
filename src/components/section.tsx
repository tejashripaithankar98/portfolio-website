import type { ReactNode } from "react";

/**
 * Page section with a heading that labels it for screen readers. An `aside`
 * sits beside the heading and content on wide screens, and below on narrow ones.
 */
export function Section({
  id,
  heading,
  aside,
  children,
}: {
  id: string;
  heading: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  const main = (
    <>
      <h2
        id={`${id}-heading`}
        data-heading
        className="mb-8 text-4xl font-bold tracking-tight sm:mb-12 sm:text-5xl"
      >
        {heading}
      </h2>
      {children}
    </>
  );
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
    >
      {aside ? (
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
          <div>{main}</div>
          {aside}
        </div>
      ) : (
        main
      )}
    </section>
  );
}
