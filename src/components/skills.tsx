import { profile } from "@/data/profile";
import { Section } from "./section";
import { SkillsOrbit } from "./skills-orbit";

export function Skills() {
  const { heading, groups } = profile.skills;
  return (
    <Section id="skills" heading={heading}>
      <SkillsOrbit groups={groups} />
    </Section>
  );
}
