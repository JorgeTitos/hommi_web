export function SectionHeading({ eyebrow, title, className = "" }: { eyebrow: string; title: string; className?: string }) {
  return (
    <div className={className}>
      <p className="t-eyebrow mb-4 mt-0">{eyebrow}</p>
      <h2 className="t-display-l max-w-[18ch] md:max-w-[22ch]">{title}</h2>
    </div>
  );
}
