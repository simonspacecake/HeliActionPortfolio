import Image from "next/image";
import Link from "next/link";

interface HeroProps {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}

export default function Hero({ title, subtitle, ctaLabel, ctaHref, image, imageAlt }: HeroProps) {
  return (
    <section className="relative h-screen min-h-[600px] flex items-end pb-20">
      <Image
        src={image}
        alt={imageAlt}
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <p className="text-[#C8102E] font-bold uppercase tracking-widest text-sm mb-3">
          Summit Charter
        </p>
        <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6 max-w-3xl">
          {title}
        </h1>
        <p className="text-white/80 text-lg max-w-xl mb-8">{subtitle}</p>
        <Link
          href={ctaHref}
          className="inline-flex bg-[#C8102E] text-white font-bold px-8 py-4 uppercase tracking-widest text-sm hover:bg-red-700 transition-colors"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
