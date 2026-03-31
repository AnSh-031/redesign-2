import React from 'react';
import { LayoutGrid, Ticket, History, User, TrainFront } from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, active = false }) => (
  <div className="group relative flex items-center justify-center py-4 cursor-pointer">
    {/* The Icon */}
    <div className={`p-3 rounded-xl transition-all duration-300 ${
      active 
        ? 'bg-emerald-500/10 text-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.1)]' 
        : 'text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800'
    }`}>
      <Icon size={22} strokeWidth={active ? 2.5 : 2} />
    </div>

    {/* The "Better" Part: The Tooltip */}
    <div className="absolute left-20 scale-0 group-hover:scale-100 transition-all duration-200 origin-left">
      <div className="bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-md shadow-xl whitespace-nowrap">
        {label}
      </div>
    </div>

    {/* Active Indicator Line */}
    {active && (
      <div className="absolute left-0 w-1 h-6 bg-emerald-500 rounded-r-full" />
    )}
  </div>
);

const Layout = ({ children, isDarkMode }) => {
  return (
    <div className={`flex min-h-screen ${isDarkMode ? 'dark' : ''}`}>
      {/* GLOBAL NAVIGATION RAIL */}
      <aside className="fixed left-0 top-0 h-screen w-20 flex flex-col items-center py-8 z-50 
        bg-white/80 dark:bg-neutral-950/80 backdrop-blur-xl border-r border-neutral-200 dark:border-neutral-900 transition-colors duration-500">
        
        {/* Logo Slot */}
        <div className="mb-12">
          <div className="w-10 h-10 bg-neutral-900 dark:bg-white rounded-xl flex items-center justify-center text-[10px] font-black text-white dark:text-black tracking-tighter">
            XR
          </div>
        </div>

        {/* Navigation Icons */}
        <div className="flex-1 w-full space-y-2">
          <SidebarItem icon={LayoutGrid} label="Explore" active={true} />
          <SidebarItem icon={History} label="My Bookings" />
          <SidebarItem icon={Ticket} label="Offers" />
        </div>

        {/* User Profile Slot at Bottom */}
        <div className="mt-auto">
          <SidebarItem icon={User} label="Account" />
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 ml-20 bg-neutral-50 dark:bg-neutral-950 transition-colors duration-500">
        {children}
      </main>
    </div>
  );
};

export default Layout;