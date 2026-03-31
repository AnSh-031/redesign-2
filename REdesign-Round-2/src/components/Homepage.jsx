import React, { useState, useEffect } from 'react'
import TopNav from './TopNav'
import ServiceEcosystem from './ServiceEcosystem'
import CuratedJourneys from './CuratedJourneys'
import GlobalFooter from './GlobalFooter'
import { ArrowLeftRight, MapPin, Calendar, Plane, Bus, Train } from 'lucide-react'

// DATA: Transport-specific location suggestions
const locationData = {
  trains: [
    'New Delhi (NDLS)', 'Mumbai Central (BCT)', 'Bengaluru City (SBC)', 
    'Chennai Central (MAS)', 'Kolkata (HWH)', 'Jammu Tawi (JAT)', 
    'Amritsar (ASR)', 'Pune Junction (PUNE)', 'Hyderabad (HYB)', 'Lucknow (LKO)'
  ],
  flights: [
    'Indira Gandhi Intl (DEL)', 'Chhatrapati Shivaji (BOM)', 'Kempegowda Intl (BLR)',
    'Rajiv Gandhi Intl (HYB)', 'Chennai Intl (MAA)', 'Netaji Subhash (CCU)',
    'Sardar Patel (AMD)', 'Cochin Intl (COK)', 'Pune Airport (PNQ)', 'Goa Airport (GOI)'
  ],
  buses: [
    'ISBT Kashmere Gate (Delhi)', 'Majestic Bus Stand (Bengaluru)', 'MGBS (Hyderabad)',
    'Shivaji Nagar (Pune)', 'CMBT (Chennai)', 'Esplanade (Kolkata)',
    'Sindhi Camp (Jaipur)', 'Interstate Terminal (Lucknow)', 'Madiwala (Bengaluru)', 'Panvel (Mumbai)'
  ]
}

const backgrounds = {
  trains: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1800&q=80',
  flights: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2500',
  buses: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2500', 
}

const transportMetadata = {
  trains: { origin: "Search Station...", icon: <Train size={14} className="text-emerald-500" /> },
  flights: { origin: "Search Airport...", icon: <Plane size={14} className="text-blue-500" /> },
  buses: { origin: "Search Bus Stand...", icon: <Bus size={14} className="text-amber-500" /> }
}

function Homepage({ isDarkMode, onToggleTheme, onSearch }) {
  const [activeTab, setActiveTab] = useState('trains')
  const [origin, setOrigin] = useState('')
  const [destination, setDestination] = useState('')
  const [departureDate, setDepartureDate] = useState('')
  
  const [isOriginOpen, setIsOriginOpen] = useState(false)
  const [isDestinationOpen, setIsDestinationOpen] = useState(false)
  const [time, setTime] = useState(new Date())
  const [error, setError] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const filteredOriginCities = locationData[activeTab].filter((city) =>
    city.toLowerCase().includes(origin.toLowerCase())
  )

  const filteredDestinationCities = locationData[activeTab].filter((city) =>
    city.toLowerCase().includes(destination.toLowerCase())
  )

  const swapLocations = () => {
    const temp = origin;
    setOrigin(destination);
    setDestination(temp);
  }

  const handleExploreClick = () => {
    if (!origin || !destination || !departureDate) {
      setError(true)
      setTimeout(() => setError(false), 2000)
      return 
    }
    onSearch(origin, destination, departureDate, activeTab)
  }

  return (
    <>
      <section className="bg-white dark:bg-neutral-950 px-4 md:px-8 pb-12 pt-28 lg:px-12 transition-colors duration-500">
        <TopNav isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />
        <div className="mx-auto flex w-full max-w-6xl flex-col">
          
          <div className="relative min-h-[75vh] overflow-hidden rounded-[2.5rem] shadow-2xl transition-all border border-neutral-100 dark:border-neutral-900">
            <div
              className="absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out"
              style={{ backgroundImage: `url(${backgrounds[activeTab]})` }}
            />
            
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-transparent" />
            
            <div className="relative z-10 flex min-h-[75vh] flex-col justify-center px-6 md:px-10">
              <div className="mx-auto w-full max-w-5xl">
                
                {/* HERO TEXT */}
                <div className="mb-10 flex flex-col items-center text-center">
                  <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white/70 mb-3 drop-shadow-md">
                    {time.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })} • {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                  <h1 className="text-white text-4xl font-bold tracking-tight drop-shadow-lg">
                    Good Morning, <span className="text-emerald-400">Traveler</span>
                  </h1>
                </div>

                {/* TRANSPORT TABS */}
                <div className="mb-8 flex items-center justify-center">
                  <div className="flex bg-neutral-900/40 backdrop-blur-2xl p-1.5 rounded-full border border-white/10 shadow-2xl">
                    {['trains', 'flights', 'buses'].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-10 py-3 rounded-full text-[10px] font-black tracking-widest uppercase transition-all ${
                          activeTab === tab ? 'bg-white text-black shadow-xl scale-105' : 'text-white/60 hover:text-white'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                {/* COMPACT SEARCH BAR */}
                <div className={`flex w-full flex-col lg:flex-row items-stretch lg:items-center rounded-[2rem] border ${error ? 'border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.2)]' : 'border-neutral-200 dark:border-neutral-800'} bg-white p-2 shadow-premium dark:bg-neutral-900 transition-all duration-300`}>
                  
                  <div className="flex flex-1 flex-col md:flex-row items-center">
                    
                    {/* FROM INPUT */}
                    <div className="relative w-full md:w-1/2 px-6 py-3">
                      <p className="mb-1 text-[8px] font-black uppercase tracking-[0.2em] text-neutral-400">From</p>
                      <input
                        type="text"
                        value={origin}
                        onChange={(e) => { setOrigin(e.target.value); if(error) setError(false); }}
                        onFocus={() => setIsOriginOpen(true)}
                        onBlur={() => setTimeout(() => setIsOriginOpen(false), 200)}
                        placeholder={transportMetadata[activeTab].origin}
                        className="w-full bg-transparent p-0 text-lg font-bold text-neutral-900 outline-none focus:ring-0 dark:text-white placeholder-neutral-500/40"
                      />
                      {isOriginOpen && origin.length > 0 && (
                        <div className="absolute left-2 right-2 top-full z-50 mt-2 rounded-2xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                          {filteredOriginCities.map((city) => (
                            <button 
                              key={city} 
                              onMouseDown={() => { setOrigin(city); setIsOriginOpen(false); }} 
                              className="flex items-center gap-3 w-full px-5 py-4 text-left text-xs font-black uppercase tracking-tight text-neutral-900 dark:text-neutral-100 hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors"
                            >
                              {transportMetadata[activeTab].icon} {city}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* SWAP BUTTON */}
                    <button onClick={swapLocations} className="mx-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-100 bg-white text-neutral-400 shadow-sm hover:text-emerald-500 hover:rotate-180 transition-all duration-700">
                      <ArrowLeftRight size={16} />
                    </button>

                    {/* TO INPUT */}
                    <div className="relative w-full md:w-1/2 border-l-0 md:border-l border-neutral-100 px-6 py-3 dark:border-neutral-800">
                      <p className="mb-1 text-[8px] font-black uppercase tracking-[0.2em] text-neutral-400">To</p>
                      <input
                        type="text"
                        value={destination}
                        onChange={(e) => { setDestination(e.target.value); if(error) setError(false); }}
                        onFocus={() => setIsDestinationOpen(true)}
                        onBlur={() => setTimeout(() => setIsDestinationOpen(false), 200)}
                        placeholder={transportMetadata[activeTab].origin}
                        className="w-full bg-transparent p-0 text-lg font-bold text-neutral-900 outline-none focus:ring-0 dark:text-white placeholder-neutral-500/40"
                      />
                      {isDestinationOpen && destination.length > 0 && (
                        <div className="absolute left-2 right-2 top-full z-50 mt-2 rounded-2xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                          {filteredDestinationCities.map((city) => (
                            <button 
                              key={city} 
                              onMouseDown={() => { setDestination(city); setIsDestinationOpen(false); }} 
                              className="flex items-center gap-3 w-full px-5 py-4 text-left text-xs font-black uppercase tracking-tight text-neutral-900 dark:text-neutral-100 hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors"
                            >
                              {transportMetadata[activeTab].icon} {city}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* DEPARTURE DATE */}
                  <div className="flex items-center border-l-0 lg:border-l border-neutral-100 px-6 py-3 dark:border-neutral-800">
                    <div className="flex-1">
                      <p className="mb-1 text-[8px] font-black uppercase tracking-[0.2em] text-neutral-400">Departure</p>
                      <input 
                        type="date" 
                        value={departureDate}
                        onChange={(e) => { setDepartureDate(e.target.value); if(error) setError(false); }}
                        className="w-full bg-transparent text-sm font-black text-neutral-900 dark:text-white outline-none cursor-pointer" 
                      />
                    </div>
                  </div>

                  {/* EXPLORE BUTTON */}
                  <button 
                    onClick={handleExploreClick}
                    className={`lg:ml-4 rounded-2xl px-10 py-4 text-[10px] font-black tracking-[0.3em] uppercase transition-all hover:scale-[1.02] active:scale-95 ${
                      error 
                        ? 'bg-red-500 text-white' 
                        : 'bg-neutral-900 text-white dark:bg-white dark:text-black hover:bg-emerald-500'
                    }`}
                  >
                    {error ? 'Missing' : 'Explore'}
                  </button>

                </div>
              </div>
            </div>
          </div>

          <ServiceEcosystem />
          <CuratedJourneys />
        </div>
      </section>
      <GlobalFooter />
    </>
  )
}

export default Homepage