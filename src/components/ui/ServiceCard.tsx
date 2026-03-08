import Image from "next/image";
import Link from "next/link";

interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  image: string;
}

export default function ServiceCard({ title, description, href, image }: ServiceCardProps) {
  return (
    <Link href={href} className="group block relative overflow-hidden aspect-[4/3]">
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="text-white font-black text-xl mb-2">{title}</h3>
        <p className="text-white/70 text-sm leading-relaxed">{description}</p>
        <span className="inline-block mt-3 text-[#C8102E] text-xs font-bold uppercase tracking-widest">
          Learn More →
        </span>
      </div>
    </Link>
  );
}
