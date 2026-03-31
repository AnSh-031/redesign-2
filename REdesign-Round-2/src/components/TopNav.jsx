import ThemeToggle from './ThemeToggle'

const navLinks = ['Trains', 'Flights', 'Hotels', 'Holidays']

function TopNav({ isDarkMode, onToggleTheme }) {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-neutral-200 bg-neutral-50/70 backdrop-blur-md dark:border-neutral-800 dark:bg-neutral-950/70">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 md:px-10">
        <div className="text-sm font-bold uppercase tracking-widest text-neutral-900 dark:text-white">
          IRCTC / NEXT
        </div>

        <nav aria-label="Primary navigation">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link}>
                <button
                  type="button"
                  className="text-sm tracking-wide text-neutral-500 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"
                >
                  {link}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle isDarkMode={isDarkMode} onToggle={onToggleTheme} />
          <button
            type="button"
            className="rounded-full border border-neutral-300 px-6 py-2 text-sm text-neutral-800 transition-all hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-white dark:hover:text-black"
          >
            Sign In
          </button>
        </div>
      </div>
    </header>
  )
}

export default TopNav
