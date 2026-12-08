import { ArrowDownRight, FileText, GraduationCap, Mail, MapPin } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons";
import { profile, proofStrip } from "@/data/portfolio";

const btnBase =
  "inline-flex h-10 items-center gap-2 rounded-md px-4 text-sm font-medium transition-colors";

export default function Hero() {
  const { education: edu, links } = profile;
  return (
    <section id="top" aria-labelledby="hero-title" className="mx-auto max-w-6xl px-4 pb-12 pt-16 sm:px-6 sm:pt-24">
      <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-muted">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
        {profile.location}
      </p>
      <h1 id="hero-title" className="text-4xl font-semibold tracking-tight sm:text-6xl">
        {profile.name}
      </h1>
      <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg font-medium text-accent-2 sm:text-xl">
        {profile.headlineParts.map((part, i) => (
          <span key={part} className="inline-flex items-center gap-3">
            {i > 0 && (
              <span aria-hidden className="text-muted">
                •
              </span>
            )}
            {part}
          </span>
        ))}
      </p>
      <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
        {profile.subHeadline}
      </p>

      <ul className="mt-6 flex flex-col gap-2 font-mono text-xs text-muted sm:text-sm">
        <li className="flex items-start gap-2">
          <MapPin size={15} aria-hidden className="mt-0.5 shrink-0 text-accent" />
          {profile.location} ({profile.hometown})
        </li>
        <li className="flex items-start gap-2">
          <GraduationCap size={15} aria-hidden className="mt-0.5 shrink-0 text-accent" />
          <span>
            {edu.degree}, {edu.school}, {edu.city} ({edu.years}) | CGPA {edu.cgpa} ({edu.rank})
          </span>
        </li>
      </ul>

      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#projects" className={`${btnBase} bg-accent text-accent-fg hover:opacity-90`}>
          View projects <ArrowDownRight size={16} aria-hidden />
        </a>
        <a
          href={links.resume}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btnBase} border border-line text-fg hover:bg-surface-2`}
        >
          <FileText size={16} aria-hidden /> Resume PDF
        </a>
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btnBase} border border-line text-fg hover:bg-surface-2`}
        >
          <Github size={16} aria-hidden /> GitHub
        </a>
        <a
          href={links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btnBase} border border-line text-fg hover:bg-surface-2`}
        >
          <Linkedin size={16} aria-hidden /> LinkedIn
        </a>
        <a href={`mailto:${links.email}`} className={`${btnBase} border border-line text-fg hover:bg-surface-2`}>
          <Mail size={16} aria-hidden /> Email
        </a>
      </div>

      <ul
        aria-label="At a glance"
        className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
      >
        {proofStrip.map((item) => (
          <li key={item} className="bg-surface px-4 py-4 font-mono text-xs leading-relaxed text-fg sm:text-[13px]">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
