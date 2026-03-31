import React, { useState } from 'react';
import { Plane, Clock, Luggage, ShieldCheck } from 'lucide-react';

const FlightCard = ({ flight }) => {
  const [selectedClass, setSelectedClass] = useState(flight.classes[0]);

  return (
    <div className="group bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-[2.5rem] p-6 mb-4 transition-all duration-300 hover:border-blue-500/20 hover:shadow-xl">
      <div className="flex flex-col lg:flex-row lg:items-center gap-6">
        
        {/* IDENTITY */}
        <div className="flex items-center gap-4 lg:w-1/4 shrink-0">
          <div className="h-12 w-12 rounded-2xl bg-neutral-50 dark:bg-neutral-800 flex items-center justify-center text-blue-500">
            <Plane size={22} />
          </div>
          <div>
            <h3 className="font-black text-base text-neutral-900 dark:text-white uppercase">{flight.airline}</h3>
            <span className="text-[8px] font-black bg-blue-50 dark:bg-blue-900/20 px-1.5 py-0.5 rounded text-blue-600 uppercase">Terminal {flight.terminal}</span>
          </div>
        </div>

        {/* LOGISTICS */}
        <div className="flex-1 flex items-center justify-between px-6 border-x border-neutral-50 dark:border-neutral-800">
          <div className="text-left">
            <p className="text-xl font-black dark:text-white">{flight.depTime}</p>
            <p className="text-[10px] font-black text-blue-500">{flight.fromCode}</p>
          </div>
          <div className="flex flex-col items-center flex-1 max-w-[120px]">
            <span className="text-[8px] font-black text-neutral-300 uppercase italic">{flight.duration}</span>
            <div className="w-full h-[1px] bg-neutral-100 dark:bg-neutral-800 relative my-2">
              <Plane size={10} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-neutral-300 rotate-90" />
            </div>
            <span className="text-[8px] font-bold text-neutral-400 uppercase">{flight.stops}</span>
          </div>
          <div className="text-right">
            <p className="text-xl font-black dark:text-white">{flight.arrTime}</p>
            <p className="text-[10px] font-black text-blue-500">{flight.toCode}</p>
          </div>
        </div>

        {/* SELECTION: Now matches TrainCard UX */}
        <div className="lg:w-[35%] flex items-center justify-end gap-4">
          <div className="flex gap-2">
            {flight.classes.map((cls) => (
              <button 
                key={cls.name} 
                onClick={() => setSelectedClass(cls)}
                className={`flex flex-col items-center justify-center min-w-[70px] p-2 rounded-xl border transition-all duration-300 ${
                  selectedClass.name === cls.name 
                    ? 'bg-neutral-900 border-neutral-900 text-white dark:bg-white dark:text-black shadow-lg scale-105' 
                    : 'bg-white dark:bg-neutral-900 border-neutral-100 dark:border-neutral-800 text-neutral-500 hover:border-blue-500'
                }`}
              >
                <span className="text-[9px] font-black uppercase">{cls.name}</span>
                <span className={`text-[7px] font-bold flex items-center gap-1 mt-1 opacity-70`}>
                  <Luggage size={8}/> {cls.bags}
                </span>
              </button>
            ))}
          </div>
          <div className="text-right ml-4">
            <p className="text-xl font-black text-neutral-900 dark:text-white tracking-tighter leading-none mb-1">{selectedClass.price}</p>
            <button className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-black text-[10px] uppercase shadow-lg shadow-blue-500/20 active:scale-95 transition-transform">
              Book
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default FlightCard;