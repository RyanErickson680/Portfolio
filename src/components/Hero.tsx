import { profile } from "@/data/portfolio";
import { NodeMarkIcon } from "@/components/icons";

export default function Hero() {
  return (
    <section id="about" className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
      <div className="overflow-hidden rounded-2xl border border-border bg-surface/60">
        <div className="flex items-center justify-between border-b border-border px-6 py-3 font-mono text-[11px] tracking-wide text-muted uppercase sm:px-10">
          <span>Rev. 2026.1</span>
          <span className="flex items-center gap-1.5">
            <NodeMarkIcon className="h-3.5 w-3.5 text-accent" />
            Datasheet
          </span>
        </div>

        <div className="px-6 py-10 sm:px-10 sm:py-14">
          <p className="font-mono text-xs tracking-widest text-accent uppercase">
            {profile.eyebrow}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-4 font-mono text-sm text-muted">
            <span className="text-accent">&gt;</span> {profile.tagline}
            <span className="cursor-blink text-accent">_</span>
          </p>

          <p className="mt-6 max-w-xl text-base leading-7 text-muted">{profile.summary}</p>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-6 font-mono text-xs sm:grid-cols-4">
            {profile.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="tracking-wide text-muted uppercase">{stat.label}</dt>
                <dd className="mt-1 text-foreground">{stat.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
            >
              View Resume
            </a>
            <a
              href="#contact"
              className="rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
