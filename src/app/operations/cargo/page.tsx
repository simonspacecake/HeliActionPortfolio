import SiteLayout from "@/components/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureSection from "@/components/ui/FeatureSection";
import CTABanner from "@/components/ui/CTABanner";

const capabilities = [
  { title: "Construction Supply", body: "Deliver building materials, equipment, and prefabricated elements to high-altitude construction sites inaccessible by road." },
  { title: "Infrastructure Maintenance", body: "Power line inspection, cable car maintenance, and alpine infrastructure support across the region." },
  { title: "Agricultural Transport", body: "Livestock relocation, alpine meadow supply runs, and seasonal agricultural logistics." },
  { title: "Remote Area Resupply", body: "Mountain huts, research stations, and isolated facilities — we keep remote operations running." },
];

export default function CargoPage() {
  return (
    <SiteLayout>
      <PageHero
        title="Cargo & Logistics"
        subtitle="Where roads end, Summit Charter begins."
        image="https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=1600"
        imageAlt="Cargo helicopter"
      />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            label="Capabilities"
            title="Precision Freight, Any Altitude"
            subtitle="Our cargo operations are certified to the highest commercial aviation standards. We handle payloads from small precision loads to multi-tonne external sling operations."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {capabilities.map((c) => (
              <div key={c.title} className="bg-[#F5F5F0] p-8">
                <h3 className="font-black text-lg text-[#1C1C1E] mb-2">{c.title}</h3>
                <p className="text-[#4A4A4A] text-sm leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FeatureSection
        title="Long-Line & Sling Operations"
        body="Our pilots are certified for precision long-line cargo operations — ideal for construction, infrastructure, and agricultural tasks requiring exact placement at altitude."
        image="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200"
        imageAlt="Cargo sling operation"
        reverse
      />
      <CTABanner
        title="Plan Your Cargo Operation"
        body="Our operations team will assess your logistics needs and propose the most efficient solution."
        ctaLabel="Get in Touch"
        ctaHref="/company"
        dark
      />
    </SiteLayout>
  );
}
