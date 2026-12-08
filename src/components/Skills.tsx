import { skills } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionHeading index="04" title="Technical Skills" id="skills-title" />
      <dl className="grid gap-4 md:grid-cols-3">
        {skills.map((group) => (
          <div key={group.label} className="rounded-lg border border-line bg-surface p-6">
            <dt className="font-mono text-xs uppercase tracking-wide text-accent">{group.label}</dt>
            <dd className="mt-4">
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded border border-line bg-surface-2 px-2 py-1 font-mono text-xs text-fg"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
