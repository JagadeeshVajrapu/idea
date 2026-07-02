interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeader({ badge, title, subtitle, align = "center" }: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "";
  return (
    <div className={`max-w-2xl mb-12 ${alignClass}`}>
      {badge && (
        <p className="text-xs font-bold uppercase tracking-widest text-[#C5A572] mb-3">{badge}</p>
      )}
      <h2 className="text-3xl sm:text-4xl font-black text-[#0F172A] tracking-tight mb-3">{title}</h2>
      {subtitle && <p className="text-[#64748B] leading-relaxed">{subtitle}</p>}
    </div>
  );
}
