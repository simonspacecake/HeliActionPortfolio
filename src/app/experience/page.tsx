import SiteLayout from "@/components/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import ServiceCard from "@/components/ui/ServiceCard";
import SectionTitle from "@/components/ui/SectionTitle";
import CTABanner from "@/components/ui/CTABanner";

const experiences = [
  {
    title: "Alpine Scenic Tours",
    description: "Glacier overflights, peak circuits, and valley panoramas from above.",
    href: "/experience/scenic-tours",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
  },
  {
    title: "Heli-Skiing",
    description: "Drop into pristine off-piste terrain with professional ski guides.",
    href: "/experience/heli-skiing",
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800",
  },
  {
    title: "Private Transfer",
    description: "Point-to-point helicopter transfers across the Alps.",
    href: "/experience/private-transfer",
    image: "https://images.unsplash.com/photo-1583243567890-4a1c3ee8c0cb?w=800",
  },
];

export default function ExperiencePage() {
  return (
    <SiteLayout>
      <PageHero
        title="Experience"
        subtitle="Unforgettable alpine adventures from the air."
        image="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600"
        imageAlt="Alpine helicopter experience"
      />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            label="Our Experiences"
            title="Choose Your Adventure"
            subtitle="Whether you seek the thrill of untouched powder or the serenity of a glacier overflight, we have the perfect experience for you."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
            {experiences.map((e) => (
              <ServiceCard key={e.href} {...e} />
            ))}
          </div>
        </div>
      </section>
      <CTABanner
        title="Gift an Experience"
        body="Give the gift of altitude. Our gift vouchers are available for all tour packages."
        ctaLabel="View Vouchers"
        ctaHref="/shop"
        dark
      />
    </SiteLayout>
  );
}
