import SiteLayout from "@/components/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureSection from "@/components/ui/FeatureSection";
import CTABanner from "@/components/ui/CTABanner";

const services = [
  { title: "Feature Film Support", body: "Full production support including location scouting, camera ship configuration, and certified aerial cinematographers." },
  { title: "Commercial Production", body: "Fast turnaround aerial work for automotive, lifestyle, and luxury brand campaigns." },
  { title: "Documentary Flights", body: "Long-duration observation flights for wildlife, environmental, and adventure documentaries." },
  { title: "Photography Charters", body: "Private charters for photographers who need precise positioning and flight stability." },
];

export default function AerialMediaPage() {
  return (
    <SiteLayout>
      <PageHero
        title="Aerial Media"
        subtitle="Your lens. Our altitude. Extraordinary results."
        image="https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=1600"
        imageAlt="Aerial film production"
      />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            label="Production Services"
            title="Film & Photography from the Sky"
            subtitle="We work closely with production teams, DOPs, and photography directors to achieve the exact shots they need. Safety, precision, and creativity — guaranteed."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {services.map((s) => (
              <div key={s.title} className="border border-[#E5E5E5] p-8 hover:border-[#C8102E] transition-colors">
                <h3 className="font-black text-lg text-[#1C1C1E] mb-2">{s.title}</h3>
                <p className="text-[#4A4A4A] text-sm leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FeatureSection
        title="Certified Aerial Camera Platforms"
        body="Our modified aircraft can carry a range of gyro-stabilized camera systems. We work with RED, ARRI, and Sony cinema cameras, as well as high-resolution still systems. Our pilots are trained to maintain precise hover and altitude for critical shots."
        image="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200"
        imageAlt="Aerial camera system"
        reverse
      />
      <CTABanner
        title="Start Your Production"
        body="Send us your shot list and schedule. We'll handle the rest from above."
        ctaLabel="Contact Production Team"
        ctaHref="/company"
      />
    </SiteLayout>
  );
}
