export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-6">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted uppercase">
        <span className="flex items-center gap-2">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
          System Online
        </span>
        <span>&copy; {new Date().getFullYear()} Ryan Erickson</span>
      </div>
    </footer>
  );
}
