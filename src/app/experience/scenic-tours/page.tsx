import SiteLayout from "@/components/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureSection from "@/components/ui/FeatureSection";
import CTABanner from "@/components/ui/CTABanner";

const routes = [
  {
    name: "Glacier Circuit",
    duration: "25 min",
    price: "CHF 290 / person",
    description: "Fly over three ancient glaciers and circle the massif's highest peak. Ideal for first-time visitors.",
  },
  {
    name: "Grand Alpine Tour",
    duration: "45 min",
    price: "CHF 490 / person",
    description: "Extended panoramic tour covering the full alpine ridge, valley towns, and pristine snowfields.",
  },
  {
    name: "Sunset Summit",
    duration: "30 min",
    price: "CHF 390 / person",
    description: "Time your flight with the golden hour for the most dramatic alpine photography.",
  },
];

export default function ScenicToursPage() {
  return (
    <SiteLayout>
      <PageHero
        title="Alpine Scenic Tours"
        subtitle="See the Alps from a perspective few ever experience."
        image="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600"
        imageAlt="Alpine scenic helicopter tour"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            label="Tour Routes"
            title="Choose Your Route"
            subtitle="All tours depart from our Alpine Heliport and include a full safety briefing. Private bookings available."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {routes.map((r) => (
              <div key={r.name} className="border border-[#E5E5E5] p-8 hover:border-[#C8102E] transition-colors">
                <h3 className="font-black text-xl text-[#1C1C1E] mb-1">{r.name}</h3>
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-xs font-bold text-[#C8102E] uppercase tracking-widest">{r.duration}</span>
                  <span className="text-xs text-[#4A4A4A]">{r.price}</span>
                </div>
                <p className="text-[#4A4A4A] text-sm leading-relaxed">{r.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeatureSection
        title="Safety First, Always"
        body="Every flight is operated by EASA-certified pilots with thousands of mountain flying hours. We conduct full pre-flight briefings and adhere to the strictest alpine aviation safety standards."
        image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200"
        imageAlt="Pilot safety briefing"
        reverse
      />

      <CTABanner
        title="Ready for Takeoff?"
        body="Contact our team to book your scenic tour or inquire about private group flights."
        ctaLabel="Make an Enquiry"
        ctaHref="/company"
      />
    </SiteLayout>
  );
}
