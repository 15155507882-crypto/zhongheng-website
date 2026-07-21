export function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-12">
      {subtitle && (
        <p className="text-[12px] tracking-[.16em] text-[#6b7fa8] mb-3.5">
          {subtitle}
        </p>
      )}
      <h2 className="text-[clamp(36px,4.5vw,68px)] leading-[1.14] tracking-[-.05em] font-extralight text-[var(--text)]">
        {title}
      </h2>
    </div>
  );
}
