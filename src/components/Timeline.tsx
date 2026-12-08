import { Award, BadgeCheck, Briefcase, Presentation } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { timeline, type TimelineKind } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

const icons: Record<TimelineKind, LucideIcon> = {
  work: Briefcase,
  award: Award,
  talk: Presentation,
  cert: BadgeCheck,
};

export default function Timeline() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionHeading index="03" title="Experience & Milestones" id="experience-title" />
      <ol className="relative ml-3 border-l border-line">
        {timeline.map((item) => {
          const Icon = icons[item.kind];
          return (
            <li key={`${item.date}-${item.role}`} className="relative pb-8 pl-8 last:pb-0">
              <span
                aria-hidden
                className="absolute -left-[13px] top-0.5 flex h-6 w-6 items-center justify-center rounded-full border border-line bg-surface text-accent"
              >
                <Icon size={13} />
              </span>
              <p className="font-mono text-xs text-accent-2">{item.date}</p>
              <h3 className="mt-1 text-base font-semibold">
                {item.role} <span className="font-normal text-muted">— {item.org}</span>
              </h3>
              <p className="mt-1 max-w-3xl text-sm leading-relaxed text-muted">{item.description}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
