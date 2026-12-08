import { Activity, ShieldCheck, FlaskConical } from "lucide-react";
import { philosophy } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

const icons = [Activity, ShieldCheck, FlaskConical];

export default function Philosophy() {
  return (
    <section id="philosophy" aria-labelledby="philosophy-title" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionHeading index="01" title="Engineering Philosophy" id="philosophy-title" />
      <div className="grid gap-4 md:grid-cols-3">
        {philosophy.map((card, i) => {
          const Icon = icons[i % icons.length];
          return (
            <article key={card.title} className="rounded-lg border border-line bg-surface p-6">
              <Icon size={20} aria-hidden className="text-accent" />
              <h3 className="mt-4 text-lg font-semibold">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{card.body}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
