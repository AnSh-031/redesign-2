import React, { useState } from 'react';
import { Train, Clock, Utensils, Info } from 'lucide-react';

const TrainCard = ({ train, formattedDate }) => {
  const [selectedClass, setSelectedClass] = useState(train.classes[0]);

  const getStatusDisplay = (status) => {
    const parts = status.split(' ');
    if (parts.length > 1) return `${parts[1]} Left`;
    if (status.toLowerCase() === 'available') return "AVL";
    return status;
  };

  return (
    <div className="group bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-[2.5rem] p-6 mb-4 transition-all duration-300 hover:shadow-xl hover:border-emerald-500/20">
      <div className="flex flex-col lg:flex-row lg:items-center gap-6">
        
        {/* IDENTITY: Platform & Train Info */}
        <div className="flex items-center gap-4 lg:w-1/4 shrink-0">
          <div className="h-12 w-12 shrink-0 rounded-2xl bg-neutral-50 dark:bg-neutral-800 flex items-center justify-center text-neutral-400 group-hover:text-emerald-500 transition-colors">
            <Train size={22} />
          </div>
          <div>
            <h3 className="font-black text-base text-neutral-900 dark:text-white uppercase tracking-tight">{train.name}</h3>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">#{train.no}</span>
              <span className="text-[8px] font-black bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 rounded text-neutral-500 uppercase">PF {train.platform}</span>
            </div>
          </div>
        </div>

        {/* LOGISTICS */}
        <div className="flex flex-1 items-center justify-between px-6 border-y lg:border-y-0 lg:border-x border-neutral-50 dark:border-neutral-800 py-5 lg:py-0">
          <div className="text-left">
            <p className="text-xl font-black dark:text-white leading-none">{train.depTime}</p>
            <p className="text-[9px] font-black text-neutral-400 uppercase mt-1.5">{formattedDate}</p>
          </div>

          <div className="flex flex-col items-center px-4 flex-1">
            <span className="text-[8px] font-black text-neutral-300 dark:text-neutral-700 uppercase tracking-widest mb-2 flex items-center gap-1 italic">
              <Clock size={10} /> {train.duration}
            </span>
            <div className="w-full h-[1px] bg-neutral-100 dark:bg-neutral-800 relative">
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-neutral-200 dark:bg-neutral-700" />
            </div>
            {train.hasFood && <Utensils size={10} className="mt-2 text-neutral-300" />}
          </div>

          <div className="text-right">
            <p className="text-xl font-black dark:text-white leading-none">{train.arrTime}</p>
            <p className="text-[9px] font-black text-neutral-400 uppercase mt-1.5">{formattedDate}</p>
          </div>
        </div>

        {/* SELECTION */}
        <div className="lg:w-[40%] flex flex-col sm:flex-row items-center justify-end gap-6">
          <div className="flex flex-wrap gap-2 justify-center">
            {train.classes.map((cls) => (
              <button
                key={cls.shortName}
                onClick={() => setSelectedClass(cls)}
                className={`flex flex-col items-center justify-center min-w-[65px] py-2 rounded-xl border transition-all ${
                  selectedClass.shortName === cls.shortName
                    ? 'bg-neutral-900 border-neutral-900 text-white dark:bg-white dark:text-black shadow-lg scale-105'
                    : 'bg-white dark:bg-neutral-900 border-neutral-100 dark:border-neutral-800 text-neutral-500 hover:border-emerald-500'
                }`}
              >
                <span className="text-[10px] font-black uppercase">{cls.shortName}</span>
                <span className={`text-[7px] font-bold mt-1 ${cls.status.includes('Available') ? 'text-emerald-500' : 'text-amber-500'}`}>
                  {getStatusDisplay(cls.status)}
                </span>
              </button>
            ))}
          </div>

          <div className="flex flex-col items-center sm:items-end shrink-0">
            <p className="text-xl font-black text-neutral-900 dark:text-white mb-2">{selectedClass.price}</p>
            <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all shadow-lg shadow-emerald-500/20">
              Book
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default TrainCard;