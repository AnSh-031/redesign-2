import { useState } from 'react'
import Layout from './components/Layout'
import Homepage from './components/Homepage'
import SearchResults from './components/SearchResults'

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [currentPage, setCurrentPage] = useState('home')
  
  // 1. UPDATED: Added 'type' to the searchDetails state
  const [searchDetails, setSearchDetails] = useState({ 
    from: '', 
    to: '', 
    date: '',
    type: 'trains' // Defaulting to trains
  })

  const toggleTheme = () => {
    setIsDarkMode((current) => !current)
  }

  // 2. FIXED: Now accepts 'type' as the 4th argument from Homepage
  const handleSearch = (from, to, date, type) => {
    setSearchDetails({ from, to, date, type })
    setCurrentPage('search')
  }

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <main className="bg-neutral-50 transition-colors duration-500 dark:bg-neutral-950 min-h-screen">
        <Layout>
          {currentPage === 'home' ? (
            <Homepage 
              isDarkMode={isDarkMode} 
              onToggleTheme={toggleTheme} 
              onSearch={handleSearch} 
            />
          ) : (
            <div className="p-4">
              {/* Back Navigation */}
              <button 
                onClick={() => setCurrentPage('home')}
                className="mb-8 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-neutral-400 hover:text-emerald-500 transition-colors"
              >
                ← Back to Dashboard
              </button>

              {/* 3. Pass searchDetails (now including type) to Results */}
              <SearchResults details={searchDetails} />
            </div>
          )}
        </Layout>
      </main>
    </div>
  )
}

export default App