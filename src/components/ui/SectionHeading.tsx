type SectionHeadingProps = {
  /** Short mono label above the title, e.g. "01 / About". */
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-12 max-w-2xl">
      <p aria-hidden="true" className="text-accent mb-4 font-mono text-xs tracking-widest uppercase">
        {eyebrow}
      </p>
      <h2 className="text-fg-strong text-3xl font-semibold sm:text-5xl">{title}</h2>
      {description ? <p className="text-fg-muted mt-4 text-lg">{description}</p> : null}
    </div>
  );
}
