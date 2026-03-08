import SiteLayout from "@/components/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureSection from "@/components/ui/FeatureSection";
import CTABanner from "@/components/ui/CTABanner";

const packages = [
  {
    name: "Discovery Run",
    runs: "3 runs",
    vertical: "~2,000m vertical",
    description: "Perfect introduction to heli-skiing. Guided descent on intermediate off-piste terrain.",
  },
  {
    name: "Expert Day",
    runs: "6 runs",
    vertical: "~5,000m vertical",
    description: "Full day of steep couloirs, glacier runs, and expert terrain. Guides only take advanced skiers.",
  },
  {
    name: "Private Expedition",
    runs: "Custom",
    vertical: "Custom",
    description: "Design your own heli-ski day with a dedicated pilot and certified mountain guide.",
  },
];

export default function HeliSkiingPage() {
  return (
    <SiteLayout>
      <PageHero
        title="Heli-Skiing"
        subtitle="Untouched powder. Unreachable runs. Unforgettable descents."
        image="https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=1600"
        imageAlt="Heli-skiing in the Alps"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            label="Packages"
            title="Heli-Ski Packages"
            subtitle="All packages include certified mountain guides, avalanche safety equipment, and a pre-run weather and terrain briefing."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {packages.map((p) => (
              <div key={p.name} className="bg-[#F5F5F0] p-8">
                <h3 className="font-black text-xl text-[#1C1C1E] mb-2">{p.name}</h3>
                <div className="flex gap-4 mb-4">
                  <span className="text-xs font-bold text-[#C8102E] uppercase tracking-widest">{p.runs}</span>
                  <span className="text-xs text-[#4A4A4A]">{p.vertical}</span>
                </div>
                <p className="text-[#4A4A4A] text-sm leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeatureSection
        title="Season: December to April"
        body="We operate exclusively during peak snow conditions, selecting only the finest terrain each day based on snowpack analysis and weather. Our pilots know every ridgeline and can access zones no lift will ever reach."
        image="https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=1200"
        imageAlt="Alpine winter snowfield"
        reverse
      />

      <CTABanner
        title="Drop Into the Alps"
        body="Heli-ski bookings fill up fast in peak season. Reserve your dates early."
        ctaLabel="Enquire Now"
        ctaHref="/company"
      />
    </SiteLayout>
  );
}
