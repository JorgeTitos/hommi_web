export function SectionHeading({ eyebrow, title, className = "", align = "left" }: { eyebrow: string; title: string; className?: string; align?: "left" | "center" }) {
  const center = align === "center";
  return (
    <div className={`${center ? "text-center" : ""} ${className}`}>
      <p className="t-eyebrow mb-4 mt-0">{eyebrow}</p>
      <h2 className={`t-display-l max-w-[18ch] md:max-w-[820px] ${center ? "mx-auto" : ""}`}>{title}</h2>
    </div>
  );
}
