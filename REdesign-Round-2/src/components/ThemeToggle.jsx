import { Moon, Sun } from 'lucide-react'

function ThemeToggle({ isDarkMode, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label="Toggle theme"
      className="rounded-full border border-neutral-200 p-2 transition-all hover:bg-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-800"
    >
      {isDarkMode ? (
        <Sun className="h-5 w-5 text-neutral-400 transition-colors hover:text-white" />
      ) : (
        <Moon className="h-5 w-5 text-neutral-600 transition-colors hover:text-black" />
      )}
    </button>
  )
}

export default ThemeToggle
