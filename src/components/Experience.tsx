import SectionHeading from "@/components/SectionHeading";
import { education, experience, skills } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-3xl px-6 py-16">
      <SectionHeading index="01" title="Experience" />

      <ol className="flex flex-col gap-10 border-l border-border pl-8">
        {experience.map((job) => (
          <li key={`${job.company}-${job.period}`} className="relative">
            <span className="absolute top-1.5 -left-[37px] h-2.5 w-2.5 rotate-45 border border-accent bg-background" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-base font-medium text-foreground">
                {job.role} <span className="text-muted">· {job.company}</span>
              </h3>
              <span className="font-mono text-xs whitespace-nowrap text-accent">{job.period}</span>
            </div>
            <p className="font-mono text-xs text-muted">{job.location}</p>
            <ul className="mt-3 flex flex-col gap-1.5 text-sm leading-6 text-muted">
              {job.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="mt-16 grid gap-6 rounded-2xl border border-border bg-surface/60 p-6 sm:grid-cols-[1fr_auto] sm:p-8">
        <div>
          <p className="font-mono text-xs tracking-wide text-accent uppercase">Education</p>
          <h3 className="mt-2 text-base font-medium text-foreground">{education.school}</h3>
          <p className="mt-1 text-sm text-muted">{education.degree}</p>
          <p className="mt-1 font-mono text-xs text-muted">
            {education.location} · GPA {education.gpa}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {education.coursework.map((course) => (
              <span
                key={course}
                className="rounded-full border border-border px-2.5 py-1 text-xs text-muted"
              >
                {course}
              </span>
            ))}
          </div>
        </div>
        <p className="font-mono text-xs whitespace-nowrap text-muted sm:text-right">
          {education.period}
        </p>
      </div>

      <div className="mt-10">
        <p className="font-mono text-xs tracking-wide text-accent uppercase">Skills</p>
        <div className="mt-4 flex flex-col gap-4">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
              <span className="w-32 shrink-0 font-mono text-xs text-muted">{category}</span>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-border px-2 py-0.5 font-mono text-xs text-foreground transition-colors hover:border-accent hover:text-accent"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
