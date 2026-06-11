type SectionLabelProps = {
  children: React.ReactNode;
};

export function SectionLabel({ children }: SectionLabelProps) {
  return (
    <p className="mb-8 text-[11px] uppercase tracking-mood text-ink/45">
      {children}
    </p>
  );
}
