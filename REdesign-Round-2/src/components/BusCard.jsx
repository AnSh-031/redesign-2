import React, { useState } from 'react';
import { Bus, Star, Wifi, Zap, Droplets, Armchair } from 'lucide-react';

const BusCard = ({ bus }) => {
  const [showSeats, setShowSeats] = useState(false);
  const [selectedSeats, setSelectedSeats] = useState([]);

  // Mock seat data: 'A' = Available, 'O' = Occupied
  const seatMap = [
    ['A', 'O', 'A', 'A', 'O'], // Window Side (Double)
    ['A', 'A', 'O', 'A', 'A'], // Aisle Side (Double)
    ['X', 'X', 'X', 'X', 'X'], // AISLE GAP
    ['A', 'O', 'A', 'O', 'A'], // Single Side
  ];

  const toggleSeat = (id) => {
    if (selectedSeats.includes(id)) {
      setSelectedSeats(selectedSeats.filter(s => s !== id));
    } else {
      setSelectedSeats([...selectedSeats, id]);
    }
  };

  return (
    <div className="group bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-[2.5rem] p-6 mb-4 transition-all duration-300 hover:border-amber-500/20 hover:shadow-xl">
      <div className="flex flex-col lg:flex-row lg:items-center gap-6">
        {/* IDENTITY */}
        <div className="flex items-center gap-4 lg:w-1/4 shrink-0">
          <div className="h-12 w-12 rounded-2xl bg-neutral-50 dark:bg-neutral-800 flex items-center justify-center text-amber-500">
            <Bus size={22} />
          </div>
          <div>
            <h3 className="font-black text-base text-neutral-900 dark:text-white uppercase">{bus.operator}</h3>
            <div className="flex items-center gap-2">
              <div className="bg-emerald-500 text-white px-1.5 py-0.5 rounded text-[8px] font-black flex items-center gap-1">
                {bus.rating} <Star size={8} fill="currentColor" />
              </div>
              <span className="text-[8px] font-black text-neutral-400 uppercase">{bus.type}</span>
            </div>
          </div>
        </div>

        {/* LOGISTICS */}
        <div className="flex-1 flex items-center justify-between px-6 border-x border-neutral-50 dark:border-neutral-800">
          <div className="text-left">
            <p className="text-xl font-black dark:text-white leading-none">{bus.depTime}</p>
            <p className="text-[9px] font-black text-neutral-400 uppercase mt-1.5">{bus.pickup}</p>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[8px] font-black text-neutral-300 uppercase tracking-[0.3em]">{bus.duration}</span>
            <div className="flex items-center gap-2 mt-2 text-neutral-300">
              {bus.amenities.wifi && <Wifi size={10} />}
              {bus.amenities.power && <Zap size={10} />}
              {bus.amenities.water && <Droplets size={10} />}
            </div>
          </div>
          <div className="text-right">
            <p className="text-xl font-black dark:text-white leading-none">{bus.arrTime}</p>
            <p className="text-[9px] font-black text-neutral-400 uppercase mt-1.5">{bus.drop}</p>
          </div>
        </div>

        {/* ACTION */}
        <div className="lg:w-[30%] flex items-center justify-end gap-6">
          <div className="text-right">
            <p className="text-[9px] font-black text-emerald-500 uppercase mb-1">{bus.seatsLeft} Seats Left</p>
            <p className="text-xl font-black text-neutral-900 dark:text-white tracking-tighter leading-none">{bus.price}</p>
          </div>
          <button 
            onClick={() => setShowSeats(!showSeats)}
            className={`px-6 py-3 rounded-2xl font-black text-[10px] uppercase transition-all shadow-lg ${
              showSeats ? 'bg-neutral-900 text-white dark:bg-white dark:text-black' : 'bg-amber-500 text-white shadow-amber-500/20'
            }`}
          >
            {showSeats ? 'Close Map' : 'Select Seats'}
          </button>
        </div>
      </div>

      {/* SEAT LAYOUT COMPONENT */}
      {showSeats && (
        <div className="mt-8 pt-8 border-t border-neutral-50 dark:border-neutral-800 animate-in slide-in-from-top-4 duration-500">
          <div className="flex flex-col md:flex-row gap-10 items-start justify-center">
            {/* The Bus Grid */}
            <div className="bg-neutral-50 dark:bg-neutral-800/50 p-6 rounded-[2rem] border border-neutral-100 dark:border-neutral-800">
              <div className="flex flex-col gap-3">
                {seatMap.map((row, rowIndex) => (
                  <div key={rowIndex} className="flex gap-3">
                    {row.map((seat, colIndex) => {
                      const seatId = `${rowIndex}-${colIndex}`;
                      if (seat === 'X') return <div key={seatId} className="h-8 w-8" />; // Aisle
                      return (
                        <button
                          key={seatId}
                          disabled={seat === 'O'}
                          onClick={() => toggleSeat(seatId)}
                          className={`h-8 w-8 rounded-lg flex items-center justify-center transition-all ${
                            seat === 'O' ? 'bg-neutral-200 dark:bg-neutral-800 text-neutral-400 cursor-not-allowed' :
                            selectedSeats.includes(seatId) ? 'bg-amber-500 text-white scale-110 shadow-lg' :
                            'bg-white dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 hover:border-amber-500'
                          }`}
                        >
                          <Armchair size={14} />
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            {/* Selection Summary */}
            <div className="flex-1 max-w-xs">
              <p className="text-[10px] font-black uppercase text-neutral-400 mb-4 tracking-widest">Selection Details</p>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold dark:text-white">Selected Seats</span>
                  <span className="text-xs font-black text-amber-500">{selectedSeats.length || '--'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold dark:text-white">Total Amount</span>
                  <span className="text-lg font-black dark:text-white">₹{selectedSeats.length * 1250}</span>
                </div>
                <button className="w-full bg-emerald-500 text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest mt-4 shadow-lg shadow-emerald-500/20 active:scale-95 transition-transform">
                  Confirm Seats
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default BusCard;