import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/data/portfolio";

function CornerBrackets() {
  const base = "absolute h-3 w-3 border-accent opacity-0 transition-opacity group-hover:opacity-100";
  return (
    <>
      <span className={`${base} top-2 left-2 border-t border-l`} />
      <span className={`${base} top-2 right-2 border-t border-r`} />
      <span className={`${base} bottom-2 left-2 border-b border-l`} />
      <span className={`${base} right-2 bottom-2 border-r border-b`} />
    </>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-3xl px-6 py-16">
      <SectionHeading
        index="02"
        title="Projects"
        description="Robotics and embedded systems work, from motor control firmware to autonomous navigation."
      />
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project, i) => (
          <article
            key={project.name}
            className="group relative flex flex-col gap-3 rounded-2xl border border-border p-6 transition-colors hover:border-accent/60"
          >
            <CornerBrackets />
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg font-medium text-foreground">{project.name}</h3>
              <span className="font-mono text-xs text-accent">
                P{String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <p className="font-mono text-xs text-muted">{project.period}</p>
            <p className="text-sm leading-6 text-muted">{project.description}</p>
            <div className="mt-auto flex flex-wrap gap-2 pt-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-border px-2 py-0.5 font-mono text-xs text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
