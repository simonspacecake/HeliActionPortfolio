import SiteLayout from "@/components/SiteLayout";
import Hero from "@/components/ui/Hero";
import StatsStrip from "@/components/ui/StatsStrip";
import ServiceCard from "@/components/ui/ServiceCard";
import FeatureSection from "@/components/ui/FeatureSection";
import CTABanner from "@/components/ui/CTABanner";
import SectionTitle from "@/components/ui/SectionTitle";

const stats = [
  { value: "40+", label: "Years of Experience" },
  { value: "12k+", label: "Flight Hours Annually" },
  { value: "98%", label: "Mission Success Rate" },
  { value: "24/7", label: "Rescue Availability" },
];

const services = [
  {
    title: "Alpine Scenic Tours",
    description: "Breathtaking aerial tours over glaciers, peaks, and alpine valleys.",
    href: "/experience/scenic-tours",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
  },
  {
    title: "Heli-Skiing",
    description: "Access untouched powder runs far beyond any ski lift.",
    href: "/experience/heli-skiing",
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800",
  },
  {
    title: "Mountain Rescue",
    description: "Elite rescue operations in the most demanding alpine terrain.",
    href: "/rescue",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800",
  },
  {
    title: "Cargo & Logistics",
    description: "Precision cargo transport to sites unreachable by road.",
    href: "/operations/cargo",
    image: "https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=800",
  },
];

export default function HomePage() {
  return (
    <SiteLayout>
      <Hero
        title="Above Every Summit"
        subtitle="Alpine helicopter operations for tours, rescue, transport, and professional training."
        ctaLabel="Explore Experiences"
        ctaHref="/experience"
        image="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600"
        imageAlt="Helicopter flying over alpine peaks"
      />

      <StatsStrip stats={stats} />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            label="What We Do"
            title="Four Pillars of Alpine Excellence"
            subtitle="From sightseeing to life-saving missions — Summit Charter operates across every dimension of alpine aviation."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
            {services.map((s) => (
              <ServiceCard key={s.href} {...s} />
            ))}
          </div>
        </div>
      </section>

      <FeatureSection
        title="More Than a Flight — An Experience"
        body="Our expert pilots navigate the world's most spectacular alpine corridors, bringing you closer to nature than you've ever been. Whether you're chasing glaciers or powder runs, Summit Charter delivers every time."
        ctaLabel="Book a Tour"
        ctaHref="/experience/scenic-tours"
        image="https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200"
        imageAlt="Helicopter scenic tour"
      />

      <FeatureSection
        title="When Every Second Matters"
        body="Our rescue teams are on standby 24 hours a day, 365 days a year. Trained in the most demanding conditions, our crews combine speed, skill, and the right equipment to save lives in the Alps."
        ctaLabel="Mountain Rescue"
        ctaHref="/rescue"
        image="https://images.unsplash.com/photo-1545118017-37b75f35bb69?w=1200"
        imageAlt="Rescue helicopter in mountains"
        reverse
      />

      <CTABanner
        title="Ready to Elevate Your Perspective?"
        body="Book your alpine scenic tour or heli-ski package today. Our team is ready to take you above the clouds."
        ctaLabel="Book Now"
        ctaHref="/experience/scenic-tours"
      />
    </SiteLayout>
  );
}
