import SiteLayout from "@/components/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureSection from "@/components/ui/FeatureSection";
import CTABanner from "@/components/ui/CTABanner";

const routes = [
  { from: "Geneva Airport", to: "Alpine Heliport", time: "~18 min" },
  { from: "Zurich", to: "Alpine Heliport", time: "~35 min" },
  { from: "Milan", to: "Alpine Heliport", time: "~40 min" },
  { from: "Alpine Heliport", to: "Custom Destination", time: "On request" },
];

export default function PrivateTransferPage() {
  return (
    <SiteLayout>
      <PageHero
        title="Private Transfer"
        subtitle="Skip the road. Arrive in style."
        image="https://images.unsplash.com/photo-1583243567890-4a1c3ee8c0cb?w=1600"
        imageAlt="Private helicopter transfer"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            label="Routes"
            title="Popular Transfer Routes"
            subtitle="We operate fixed and on-demand transfer routes connecting major airports and cities to our Alpine Heliport. Private charters available to any accessible landing zone."
          />
          <div className="mt-8 divide-y divide-[#E5E5E5]">
            {routes.map((r) => (
              <div key={r.from + r.to} className="flex items-center justify-between py-5">
                <div>
                  <span className="font-bold text-[#1C1C1E]">{r.from}</span>
                  <span className="mx-3 text-[#4A4A4A]">&rarr;</span>
                  <span className="font-bold text-[#1C1C1E]">{r.to}</span>
                </div>
                <span className="text-[#C8102E] font-bold text-sm">{r.time}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeatureSection
        title="Fleet Built for Comfort"
        body="Our transfer fleet combines speed and cabin comfort — perfect for executives, families, and VIPs. All aircraft are equipped with noise-attenuating headsets, climate control, and premium seating."
        image="https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=1200"
        imageAlt="Helicopter interior"
        reverse
      />

      <CTABanner
        title="Book Your Transfer"
        body="Our team handles all logistics. Just tell us where you need to be."
        ctaLabel="Request a Quote"
        ctaHref="/company"
      />
    </SiteLayout>
  );
}
