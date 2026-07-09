import Link from "next/link";
import { NodeMarkIcon } from "@/components/icons";

const links = [
  { href: "#about", label: "About", index: "00" },
  { href: "#experience", label: "Experience", index: "01" },
  { href: "#projects", label: "Projects", index: "02" },
  { href: "#contact", label: "Contact", index: "03" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur">
      <nav className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 text-foreground">
          <NodeMarkIcon className="h-5 w-5 text-accent" />
          <span className="font-mono text-sm font-medium tracking-tight">ryan.erickson</span>
        </Link>
        <ul className="flex gap-4 font-mono text-xs tracking-wide text-muted uppercase sm:gap-6">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition-colors hover:text-accent">
                <span className="text-accent/70 sm:hidden">{link.index}</span>
                <span className="hidden sm:inline">
                  <span className="text-accent/70">{link.index} </span>
                  {link.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden items-center gap-2 font-mono text-xs text-muted sm:flex">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
          <span>OPEN TO WORK</span>
        </div>
      </nav>
    </header>
  );
}
