import SiteLayout from "@/components/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureSection from "@/components/ui/FeatureSection";
import CTABanner from "@/components/ui/CTABanner";

const capabilities = [
  { title: "HEMS Operations", body: "Helicopter Emergency Medical Service — rapid patient extraction and onboard stabilization." },
  { title: "Mountain Search & Rescue", body: "High-altitude search operations using thermal imaging and experienced alpine guides." },
  { title: "Winch & Long-line Rescue", body: "Precision extraction from terrain inaccessible by ground crews." },
  { title: "Inter-Hospital Transfer", body: "Critical care patient transfers between alpine clinics and major trauma centers." },
];

export default function RescuePage() {
  return (
    <SiteLayout>
      <PageHero
        title="Mountain Rescue"
        subtitle="24/7 elite rescue operations across the alpine region."
        image="https://images.unsplash.com/photo-1545118017-37b75f35bb69?w=1600"
        imageAlt="Rescue helicopter in mountains"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            label="Rescue Operations"
            title="When Every Second Counts"
            subtitle="Our rescue crews are trained to operate in the most extreme alpine environments. Equipped with the latest medical and rescue technology."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {capabilities.map((c) => (
              <div key={c.title} className="border-l-4 border-[#C8102E] pl-6 py-2">
                <h3 className="font-black text-lg text-[#1C1C1E] mb-2">{c.title}</h3>
                <p className="text-[#4A4A4A] text-sm leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeatureSection
        title="Support the Mission"
        body="Become a Summit Charter Rescue Patron and help us maintain our standby readiness. Your annual contribution ensures that our crews, equipment, and aircraft are always mission-ready — whether it's a summer hiker or a winter mountaineer."
        ctaLabel="Become a Patron"
        ctaHref="/company"
        image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200"
        imageAlt="Rescue team"
        reverse
      />

      <CTABanner
        title="Emergency?"
        body="In an alpine emergency, call our 24-hour rescue coordination center immediately."
        ctaLabel="Emergency Contact"
        ctaHref="/company"
        dark
      />
    </SiteLayout>
  );
}
