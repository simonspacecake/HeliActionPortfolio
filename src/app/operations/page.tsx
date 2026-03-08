import SiteLayout from "@/components/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import ServiceCard from "@/components/ui/ServiceCard";
import SectionTitle from "@/components/ui/SectionTitle";

const ops = [
  {
    title: "Cargo & Logistics",
    description: "Precision freight delivery to alpine construction sites, infrastructure projects, and remote locations.",
    href: "/operations/cargo",
    image: "https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=800",
  },
  {
    title: "Aerial Media",
    description: "Film and photography flights for productions, documentaries, and commercial campaigns.",
    href: "/operations/aerial-media",
    image: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=800",
  },
];

export default function OperationsPage() {
  return (
    <SiteLayout>
      <PageHero
        title="Operations"
        subtitle="Professional aviation services for industry and media."
        image="https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=1600"
        imageAlt="Helicopter operations"
      />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle label="Services" title="Commercial Aviation Services" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1 mt-8">
            {ops.map((o) => (
              <ServiceCard key={o.href} {...o} />
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
