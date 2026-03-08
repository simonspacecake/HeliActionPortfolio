import SiteLayout from "@/components/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureSection from "@/components/ui/FeatureSection";
import CTABanner from "@/components/ui/CTABanner";

const courses = [
  { name: "Mountain Emergency Medicine — Winter", duration: "5 days", audience: "Medical professionals, rescue teams" },
  { name: "Mountain Emergency Medicine — Summer", duration: "5 days", audience: "Medical professionals, rescue teams" },
  { name: "HEMS Crew Member Certification", duration: "10 days", audience: "Paramedics, nurses, rescue personnel" },
  { name: "Dynamic Hoisting Operations", duration: "3 days", audience: "Pilots, crew members" },
  { name: "Flight Critical Care Paramedic", duration: "8 days", audience: "Advanced paramedics" },
  { name: "Simulator Proficiency Training", duration: "Flexible", audience: "Pilots (all levels)" },
];

export default function TrainingPage() {
  return (
    <SiteLayout>
      <PageHero
        title="Training Centre"
        subtitle="World-class alpine aviation and rescue training."
        image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600"
        imageAlt="Training centre"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            label="Course Catalogue"
            title="Professional Training Programs"
            subtitle="Our Training Centre draws on decades of real alpine rescue and transport experience. Every course is taught by active pilots and medical professionals who operate in the field."
          />
          <div className="mt-8 divide-y divide-[#E5E5E5]">
            {courses.map((c) => (
              <div key={c.name} className="py-5 grid grid-cols-1 md:grid-cols-3 gap-2 items-center">
                <h3 className="font-bold text-[#1C1C1E]">{c.name}</h3>
                <span className="text-sm text-[#C8102E] font-semibold">{c.duration}</span>
                <span className="text-sm text-[#4A4A4A]">{c.audience}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeatureSection
        title="Full-Motion Flight Simulator"
        body="Our state-of-the-art flight simulator replicates alpine flying conditions including high-altitude turbulence, whiteout scenarios, and engine failures. Available for initial type training, recurrency, and customized scenario work."
        image="https://images.unsplash.com/photo-1545118017-37b75f35bb69?w=1200"
        imageAlt="Flight simulator"
        reverse
      />

      <CTABanner
        title="Register for a Course"
        body="Places fill quickly. Contact our Training Centre coordinator to reserve your seat."
        ctaLabel="Enquire Now"
        ctaHref="/company"
        dark
      />
    </SiteLayout>
  );
}
