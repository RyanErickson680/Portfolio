import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/data/portfolio";
import { ArrowUpRightIcon, GithubIcon, LinkedinIcon, MailIcon } from "@/components/icons";

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: MailIcon },
  {
    label: "GitHub",
    value: "RyanErickson680",
    href: profile.links.github,
    Icon: GithubIcon,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "ryanerickson680",
    href: profile.links.linkedin,
    Icon: LinkedinIcon,
    external: true,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-3xl px-6 py-16 pb-28">
      <SectionHeading
        index="03"
        title="Get in Touch"
        description="Open to internships, collaborations, and robotics projects — happy to chat."
      />
      <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border">
        {channels.map(({ label, value, href, Icon, external }) => (
          <a
            key={label}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="group flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-surface"
          >
            <span className="flex items-center gap-3">
              <Icon className="h-4 w-4 text-accent" />
              <span className="font-mono text-xs tracking-wide text-muted uppercase">
                {label}
              </span>
              <span className="text-sm text-foreground">{value}</span>
            </span>
            <ArrowUpRightIcon className="h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
          </a>
        ))}
      </div>
    </section>
  );
}
