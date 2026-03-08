import Image from "next/image";
import Link from "next/link";

interface FeatureSectionProps {
  title: string;
  body: string;
  ctaLabel?: string;
  ctaHref?: string;
  image: string;
  imageAlt: string;
  reverse?: boolean;
}

export default function FeatureSection({
  title, body, ctaLabel, ctaHref, image, imageAlt, reverse
}: FeatureSectionProps) {
  return (
    <section className="grid md:grid-cols-2 min-h-[480px]">
      <div className={`relative ${reverse ? "md:order-2" : ""}`}>
        <Image src={image} alt={imageAlt} fill className="object-cover" />
      </div>
      <div className={`bg-[#F5F5F0] flex items-center p-12 lg:p-20 ${reverse ? "md:order-1" : ""}`}>
        <div>
          <h2 className="text-3xl md:text-4xl font-black text-[#1C1C1E] mb-5 leading-tight">{title}</h2>
          <p className="text-[#4A4A4A] leading-relaxed mb-6">{body}</p>
          {ctaLabel && ctaHref && (
            <Link
              href={ctaHref}
              className="inline-flex bg-[#C8102E] text-white font-bold px-6 py-3 uppercase tracking-widest text-sm hover:bg-red-700 transition-colors"
            >
              {ctaLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
