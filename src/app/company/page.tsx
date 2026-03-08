import SiteLayout from "@/components/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureSection from "@/components/ui/FeatureSection";
import CTABanner from "@/components/ui/CTABanner";

const team = [
  { name: "Marc Villeneuve", role: "Chief Pilot & CEO", bio: "40 years alpine flying. Former military helicopter instructor." },
  { name: "Elisa Fontana", role: "Head of Rescue Operations", bio: "HEMS specialist with 18 years of mountain rescue experience." },
  { name: "Thomas Krenn", role: "Chief Flight Instructor", bio: "Simulator-certified instructor and ex-commercial airline pilot." },
  { name: "Lucia Barreto", role: "Operations Director", bio: "Manages cargo, logistics, and media flight coordination." },
];

export default function CompanyPage() {
  return (
    <SiteLayout>
      <PageHero
        title="Our Company"
        subtitle="Rooted in the Alps. Built on trust."
        image="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600"
        imageAlt="Summit Charter headquarters"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            label="Our Story"
            title="Four Decades Above the Alps"
            subtitle="Summit Charter was founded in the early 1980s by a small group of alpine pilots who believed the mountains deserved a dedicated aviation operation — one built not for profit alone, but for the communities, visitors, and industries that depend on the high alpine world."
          />
          <p className="text-[#4A4A4A] leading-relaxed max-w-3xl">
            Today, Summit Charter operates a modern fleet of EC145, H125, and H130 helicopters across four divisions: Experience, Rescue, Operations, and Training. We are EASA-certified, ISO 9001 quality-managed, and deeply committed to safety, sustainability, and service to the alpine region.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F5F5F0]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle label="Leadership" title="Meet the Team" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
            {team.map((t) => (
              <div key={t.name} className="bg-white p-6">
                <div className="w-full aspect-square bg-[#E5E5E5] mb-4" />
                <h3 className="font-black text-[#1C1C1E]">{t.name}</h3>
                <p className="text-[#C8102E] text-xs font-bold uppercase tracking-widest mb-2">{t.role}</p>
                <p className="text-[#4A4A4A] text-sm">{t.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeatureSection
        title="We're Hiring"
        body="Summit Charter is always looking for experienced pilots, rescue specialists, and aviation technicians. If you share our passion for alpine aviation and operational excellence, we want to hear from you."
        ctaLabel="View Open Positions"
        ctaHref="/company"
        image="https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200"
        imageAlt="Pilot career at Summit Charter"
        reverse
      />

      <CTABanner
        title="Get in Touch"
        body="Questions about our services, training programmes, or career opportunities? Our team is here to help."
        ctaLabel="Contact Us"
        ctaHref="/company"
        dark
      />
    </SiteLayout>
  );
}
