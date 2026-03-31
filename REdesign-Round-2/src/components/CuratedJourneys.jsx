import React from 'react';

const journeys = [
  {
    title: "Maharajas Express",
    desc: "Experience royal heritage and curated orchestral dining.",
    img: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80",
    status: "Limited",
    color: "bg-amber-500"
  },
  {
    title: "Euro-Himalayan",
    desc: "Cross-border corridors with seamless high-speed transfers.",
    img: "https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1200&q=80",
    status: "Active",
    color: "bg-emerald-500"
  },
  {
    title: "Coastal Hub",
    desc: "High-frequency city hops crafted for effortless transit.",
    img: "https://images.unsplash.com/photo-1474302770737-173ee21bab63?auto=format&fit=crop&w=1200&q=80",
    status: "Open",
    color: "bg-blue-500"
  }
];

export default function CuratedJourneys() {
  return (
    <section className="py-24">
      <div className="flex items-center gap-6 mb-16">
        <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-neutral-400">Curated Journeys</h2>
        <div className="h-[1px] flex-1 bg-neutral-100 dark:bg-neutral-900" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {journeys.map((item, idx) => (
          <div key={idx} className="group overflow-hidden rounded-[2.5rem] bg-white shadow-premium transition-all hover:-translate-y-2 dark:bg-neutral-900 dark:border dark:border-neutral-800">
            <div className="relative h-72 w-full overflow-hidden">
              {/* STATUS BADGE */}
              <div className="absolute top-6 left-6 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20">
                <div className={`h-1.5 w-1.5 rounded-full animate-pulse ${item.color}`} />
                <span className="text-[8px] font-black text-white uppercase tracking-widest">{item.status}</span>
              </div>
              <img 
                src={item.img} 
                alt={item.title} 
                className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" 
              />
            </div>

            <div className="p-12">
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-4 uppercase tracking-tighter">{item.title}</h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed mb-10">{item.desc}</p>
              <button className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400 hover:gap-5 transition-all">
                View Details <span>→</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}