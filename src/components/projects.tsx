import { profile } from "@/data/profile";
import { ProjectDemo } from "./project-demo";
import { Section } from "./section";
import { TagList } from "./tag-list";

export function Projects() {
  const { heading, items } = profile.projects;
  return (
    <Section id="projects" heading={heading}>
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {items.map((project, i) => (
          <li
            key={project.name}
            data-reveal
            className={`flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-accent md:last:odd:col-span-2 ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}
          >
            <ProjectDemo name={project.demo} />
            <div className="flex grow flex-col p-5 sm:p-6">
              <h3 className="text-2xl font-semibold tracking-tight">
                {project.name}
              </h3>
              <p className="mt-1 text-muted">{project.kind}</p>
              <dl className="mt-5 mb-6 space-y-4 leading-relaxed">
                <div>
                  <dt className="font-semibold">Problem</dt>
                  <dd className="text-muted">{project.problem}</dd>
                </div>
                <div>
                  <dt className="font-semibold">My role</dt>
                  <dd className="text-muted">{project.role}</dd>
                </div>
              </dl>
              <div className="mt-auto">
                <TagList
                  items={project.stack}
                  label={`Tech stack for ${project.name}`}
                />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
