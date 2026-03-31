import React from 'react';
// We use simple Lucide icons for a clean, technical look
import { Plane, Hotel, Utensils, Mountain, Package } from 'lucide-react';

const ecosystemItems = [
  { 
    icon: <Plane size={24} />, 
    title: 'Global Flights', 
    desc: 'CONNECT TO 200+ CITIES',
    color: 'group-hover:text-blue-400'
  },
  { 
    icon: <Hotel size={24} />, 
    title: 'Premium Stays', 
    desc: 'LUXURY LOUNGE ACCESS',
    color: 'group-hover:text-amber-400'
  },
  { 
    icon: <Utensils size={24} />, 
    title: 'e-Catering', 
    desc: 'CHEF-PREPARED MEALS',
    color: 'group-hover:text-orange-400'
  },
  { 
    icon: <Mountain size={24} />, 
    title: 'Holidays', 
    desc: 'CURATED ESCAPES',
    color: 'group-hover:text-emerald-400'
  },
  { 
    icon: <Package size={24} />, 
    title: 'Logistics', 
    desc: 'DOOR-TO-DOOR DELIVERY',
    color: 'group-hover:text-purple-400'
  },
];

export default function ServiceEcosystem() {
  return (
    <section className="py-16">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-10">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-neutral-500">
          Explore Ecosystem
        </h2>
        <div className="h-[1px] flex-1 bg-neutral-200 dark:bg-neutral-800 opacity-50" />
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {ecosystemItems.map((item, i) => (
          <div 
            key={i} 
            className="group relative p-6 rounded-[2rem] bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 hover:border-emerald-500/50 transition-all duration-500 cursor-pointer overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1"
          >
            {/* Subtle Gradient Glow that appears on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative z-10">
              <div className={`mb-4 text-neutral-400 transition-colors duration-300 ${item.color}`}>
                {item.icon}
              </div>
              <h3 className="text-neutral-900 dark:text-white font-bold text-sm mb-1 uppercase tracking-tight">
                {item.title}
              </h3>
              <p className="text-[9px] text-neutral-400 font-bold uppercase tracking-widest leading-tight">
                {item.desc}
              </p>
            </div>

            {/* Bottom Accent Line */}
            <div className="absolute bottom-0 left-0 h-1 w-0 bg-emerald-500 transition-all duration-500 group-hover:w-full" />
          </div>
        ))}
      </div>
    </section>
  );
}