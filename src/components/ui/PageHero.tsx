import Image from "next/image";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
}

export default function PageHero({ title, subtitle, image, imageAlt }: PageHeroProps) {
  return (
    <section className="relative h-80 md:h-[420px] flex items-end pb-12">
      <Image src={image} alt={imageAlt} fill className="object-cover" priority />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <h1 className="text-4xl md:text-6xl font-black text-white leading-tight">{title}</h1>
        {subtitle && <p className="text-white/75 mt-3 text-lg max-w-2xl">{subtitle}</p>}
      </div>
    </section>
  );
}
