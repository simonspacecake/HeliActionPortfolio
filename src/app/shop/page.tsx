import SiteLayout from "@/components/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import SectionTitle from "@/components/ui/SectionTitle";

const products = [
  { name: "Summit Charter Cap", category: "Apparel", price: "CHF 45", image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400" },
  { name: "Pilot Jacket", category: "Apparel", price: "CHF 220", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400" },
  { name: "Alpine Tour Gift Voucher", category: "Vouchers", price: "From CHF 290", image: "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=400" },
  { name: "Heli-Ski Package Voucher", category: "Vouchers", price: "From CHF 890", image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400" },
  { name: "Summit Charter Model Helicopter", category: "Collectibles", price: "CHF 120", image: "https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=400" },
  { name: "Alpine Photography Print", category: "Art", price: "CHF 85", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400" },
];

const categories = ["All", "Apparel", "Vouchers", "Collectibles", "Art"];

export default function ShopPage() {
  return (
    <SiteLayout>
      <PageHero
        title="Shop"
        subtitle="Summit Charter merchandise, vouchers, and collectibles."
        image="https://images.unsplash.com/photo-1551632811-561732d1e306?w=1600"
        imageAlt="Summit Charter shop"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle label="Store" title="Summit Charter Store" />

          {/* Category filter - visual only */}
          <div className="flex flex-wrap gap-3 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`px-5 py-2 text-sm font-bold uppercase tracking-widest border transition-colors ${
                  cat === "All"
                    ? "bg-[#C8102E] text-white border-[#C8102E]"
                    : "bg-white text-[#1C1C1E] border-[#E5E5E5] hover:border-[#C8102E]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <div key={p.name} className="group cursor-pointer">
                <div className="relative aspect-square overflow-hidden bg-[#F5F5F0] mb-4">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <p className="text-xs text-[#C8102E] font-bold uppercase tracking-widest mb-1">{p.category}</p>
                <h3 className="font-black text-[#1C1C1E] mb-1">{p.name}</h3>
                <p className="text-[#4A4A4A] text-sm">{p.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
