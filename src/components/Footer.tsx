import Link from "next/link";

const footerSections = [
  {
    title: "Experience",
    links: [
      { label: "Alpine Scenic Tours", href: "/experience/scenic-tours" },
      { label: "Heli-Skiing", href: "/experience/heli-skiing" },
      { label: "Private Transfer", href: "/experience/private-transfer" },
    ],
  },
  {
    title: "Rescue",
    links: [
      { label: "Mountain Rescue", href: "/rescue" },
    ],
  },
  {
    title: "Operations",
    links: [
      { label: "Cargo & Logistics", href: "/operations/cargo" },
      { label: "Aerial Media", href: "/operations/aerial-media" },
    ],
  },
  {
    title: "Training",
    links: [
      { label: "Training Centre", href: "/training" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/company" },
      { label: "Shop", href: "/shop" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#1C1C1E] text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Logo + tagline */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-3">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <path d="M16 4L28 26H4L16 4Z" fill="#C8102E"/>
              <path d="M10 26 Q16 14 22 26" stroke="white" strokeWidth="1.5" fill="none"/>
            </svg>
            <span className="font-black text-xl tracking-tight">
              SUMMIT <span className="text-[#C8102E]">CHARTER</span>
            </span>
          </div>
          <p className="text-white/50 text-sm">Elevate Your Perspective.</p>
        </div>

        {/* Nav columns */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#C8102E] mb-4">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/60 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-white/40 text-xs">
            &copy; {new Date().getFullYear()} Summit Charter AG. All rights reserved.
          </p>
          <p className="text-white/40 text-xs">
            Alpine Helicopter Operations
          </p>
        </div>
      </div>
    </footer>
  );
}
