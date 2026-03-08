import Link from "next/link";

interface CTABannerProps {
  title: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  dark?: boolean;
}

export default function CTABanner({ title, body, ctaLabel, ctaHref, dark }: CTABannerProps) {
  const bg = dark ? "bg-[#1C1C1E]" : "bg-[#C8102E]";
  return (
    <section className={`${bg} py-16`}>
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <h2 className="text-white text-3xl font-black mb-3">{title}</h2>
          <p className="text-white/70 max-w-xl">{body}</p>
        </div>
        <Link
          href={ctaHref}
          className="flex-shrink-0 bg-white text-[#1C1C1E] font-bold px-8 py-4 uppercase tracking-widest text-sm hover:bg-[#F5F5F0] transition-colors"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
