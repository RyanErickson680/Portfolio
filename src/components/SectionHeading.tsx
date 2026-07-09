export default function SectionHeading({
  index,
  title,
  description,
}: {
  index: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10 flex items-start gap-4">
      <span className="pt-1 font-mono text-sm text-accent">{index}</span>
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h2>
        {description && <p className="mt-2 max-w-lg text-sm text-muted">{description}</p>}
      </div>
    </div>
  );
}
