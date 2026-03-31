import React from 'react';
import { MessageSquare } from 'lucide-react';

const GlobalFooter = () => {
  // Ultra-simple data structure
  const columns = [
    { title: 'Travel', links: ['Trains', 'Flights', 'Buses'] },
    { title: 'Company', links: ['About', 'Careers', 'Contact'] },
    { title: 'Legal', links: ['Privacy', 'Terms', 'Refunds'] }
  ];

  return (
    <footer className="bg-white dark:bg-neutral-950 border-t border-neutral-100 dark:border-neutral-900 pt-16 pb-12 transition-colors">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Top Section: Brand & Socials (Text-based for stability) */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16">
          <div>
            <h2 className="text-xl font-bold tracking-tighter text-neutral-900 dark:text-white uppercase">IRCTC / NEXT</h2>
            <p className="text-[10px] text-neutral-400 mt-1 uppercase tracking-[0.3em] font-medium">Elevating the journey.</p>
          </div>
          
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-neutral-400">
            <p href="#" className="hover:text-emerald-500 transition-colors">Twitter</p>
            <p href="#" className="hover:text-emerald-500 transition-colors">Instagram</p>
            <p href="#" className="hover:text-emerald-500 transition-colors">LinkedIn</p>
          </div>
        </div>

        {/* The Grid: Simple and Clean */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-12 py-12 border-y border-neutral-100 dark:border-neutral-900">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-900 dark:text-white mb-6">
                {col.title}
              </h3>
              <ul className="space-y-4">
                {col.links.map((link) => (
                  <li key={link} className="text-sm text-neutral-500 hover:text-emerald-500 cursor-pointer transition-colors w-fit">
                    {link}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center mt-12 gap-6 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-300 dark:text-neutral-700">
          <div className="flex gap-6">
            <span>Verified Secure</span>
            <span>PCI-DSS</span>
            <span>256-Bit SSL</span>
          </div>
          <p className="text-neutral-400">© 2026 Platform Redesign</p>
        </div>
      </div>

      {/* Floating Chat Button - Simple and reliable */}
      <button 
        aria-label="Chat"
        className="fixed bottom-8 right-8 p-4 bg-neutral-900 dark:bg-white text-white dark:text-black rounded-full shadow-2xl hover:bg-emerald-500 dark:hover:bg-emerald-400 transition-all z-50 active:scale-95"
      >
        <MessageSquare size={22} />
      </button>
    </footer>
  );
};

export default GlobalFooter;