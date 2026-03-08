export default function SectionTitle({
  label,
  title,
  subtitle,
  center,
}: {
  label?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  const align = center ? "text-center mx-auto" : "";
  return (
    <div className={`max-w-2xl mb-10 ${align}`}>
      {label && (
        <p className="text-[#C8102E] text-xs font-bold uppercase tracking-widest mb-3">{label}</p>
      )}
      <h2 className="text-3xl md:text-4xl font-black text-[#1C1C1E] leading-tight">{title}</h2>
      {subtitle && <p className="text-[#4A4A4A] mt-4 leading-relaxed">{subtitle}</p>}
    </div>
  );
}
