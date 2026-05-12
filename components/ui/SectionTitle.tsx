interface SectionTitleProps {
  label?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}

export default function SectionTitle({
  label,
  title,
  subtitle,
  center,
  light,
}: SectionTitleProps) {
  return (
    <div className={`flex flex-col gap-4 ${center ? "items-center text-center" : ""}`}>
      {label && (
        <span
          className={`text-xs font-bold tracking-[0.15em] uppercase ${
            light ? "text-brand-light" : "text-brand"
          }`}
        >
          {label}
        </span>
      )}
      <h2
        className={`text-4xl lg:text-5xl font-black leading-tight ${
          light ? "text-white" : "text-neutral-950"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-lg max-w-2xl leading-relaxed ${
            light ? "text-neutral-400" : "text-neutral-500"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
