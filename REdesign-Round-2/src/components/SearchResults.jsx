import React from 'react';
import { Calendar, ChevronRight } from 'lucide-react';

// Modular Card Imports (Ensure these files exist in your directory)
import TrainCard from './TrainCard';
import FlightCard from './FlightCard';
import BusCard from './BusCard';

const SearchResults = ({ details }) => {
  
  // 1. HELPER: Safe Date Formatting
  const formatDate = (dateStr) => {
    const date = dateStr ? new Date(dateStr) : new Date();
    return date.toLocaleDateString('en-GB', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  const formattedDate = formatDate(details.date);

  // --- 2. DUMMY DATA STORE ---

  const dummyTrains = [
    { 
      id: "T1", name: "Vande Bharat Exp", no: "22440", platform: "1", 
      depTime: "06:00", arrTime: "14:05", duration: "08h 05m", hasFood: true,
      classes: [
        { shortName: "EC", price: "₹2,090", status: "Available 12" },
        { shortName: "CC", price: "₹1,050", status: "Available 84" }
      ]
    },
    { 
      id: "T2", name: "Jammu Rajdhani", no: "12425", platform: "4", 
      depTime: "20:40", arrTime: "05:00", duration: "08h 20m", hasFood: true,
      classes: [
        { shortName: "1A", price: "₹3,450", status: "Available 04" },
        { shortName: "2A", price: "₹2,100", status: "Available 18" }
      ]
    }
  ];

  const dummyFlights = [
    {
      id: "AI-801", airline: "Air India", terminal: "3", craft: "Boeing 787",
      depTime: "07:30", arrTime: "09:45", duration: "2h 15m", 
      fromCode: "HYB", toCode: "DEL", stops: "Non-stop", isRefundable: true,
      classes: [
        { name: "Economy", price: "₹6,800", bags: "20kg" },
        { name: "Business", price: "₹22,400", bags: "40kg" }
      ]
    },
    {
      id: "QP-1102", airline: "Akasa Air", terminal: "1", craft: "737 Max",
      depTime: "11:20", arrTime: "13:30", duration: "2h 10m", 
      fromCode: "HYB", toCode: "DEL", stops: "Non-stop", isRefundable: false,
      classes: [
        { name: "Saver", price: "₹4,950", bags: "15kg" },
        { name: "Flexi", price: "₹5,600", bags: "20kg" }
      ]
    }
  ];

  const dummyBuses = [
    {
      id: "ZN-102", operator: "Zingbus Premium", rating: "4.8", type: "AC Sleeper (2+1)",
      depTime: "22:00", arrTime: "06:30", duration: "8h 30m", 
      pickup: "MGBS (Hyderabad)", drop: "ISBT (Delhi)",
      seatsLeft: 14, price: "₹1,250", // Flat price for seat selection
      amenities: { wifi: true, power: true, water: true }
    },
    {
      id: "NX-44", operator: "NeuGo Electric", rating: "4.9", type: "AC Seater",
      depTime: "08:00", arrTime: "15:45", duration: "7h 45m", 
      pickup: "LB Nagar", drop: "Vijayawada",
      seatsLeft: 22, price: "₹750",
      amenities: { wifi: true, power: true, water: false }
    }
  ];

  // --- 3. RENDERING LOGIC ---
  const renderResults = () => {
    const type = (details.type || "").toLowerCase().trim();

    // Check for Bus
    if (type.includes('bus')) {
      return dummyBuses.map(bus => <BusCard key={bus.id} bus={bus} />);
    }
    
    // Check for Flight
    if (type.includes('flight')) {
      return dummyFlights.map(flight => <FlightCard key={flight.id} flight={flight} />);
    }

    // Default to Train (Matches 'train', 'trains', or empty string)
    return dummyTrains.map(train => (
      <TrainCard key={train.id} train={train} formattedDate={formattedDate} />
    ));
  };

  return (
    <div className="max-w-6xl mx-auto p-4 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      
      {/* HEADER BAR (Glassmorphism Style) */}
      <div className="bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-[2.5rem] p-6 mb-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <div className="text-left">
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-neutral-400 mb-1">Departure</p>
            <h2 className="text-lg font-black text-neutral-900 dark:text-white uppercase tracking-tight">
              {details.from || "Hyderabad (HYB)"}
            </h2>
          </div>
          
          <div className="text-neutral-200 dark:text-neutral-700">
            <ChevronRight size={24} />
          </div>

          <div className="text-left">
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-neutral-400 mb-1">Arrival</p>
            <h2 className="text-lg font-black text-neutral-900 dark:text-white uppercase tracking-tight">
              {details.to || "New Delhi (NDLS)"}
            </h2>
          </div>
        </div>

        {/* DATE DISPLAY */}
        <div className="flex items-center gap-4 bg-neutral-50 dark:bg-neutral-800/50 px-5 py-3 rounded-2xl border border-neutral-100 dark:border-neutral-800">
          <Calendar size={16} className="text-emerald-500" />
          <div className="text-left">
            <p className="text-[8px] font-black uppercase text-neutral-400">Date</p>
            <p className="text-xs font-black dark:text-white uppercase tracking-tighter">{formattedDate}</p>
          </div>
        </div>
      </div>

      {/* DYNAMIC LIST SECTION */}
      <div className="space-y-4 pb-20">
        {renderResults()}
      </div>

    </div>
  );
};

export default SearchResults;