interface Stat {
  value: string;
  label: string;
}

export default function StatsStrip({ stats }: { stats: Stat[] }) {
  return (
    <section className="bg-[#1C1C1E] py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-4xl md:text-5xl font-black text-[#C8102E]">{stat.value}</p>
              <p className="text-white/60 text-sm mt-2 uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
