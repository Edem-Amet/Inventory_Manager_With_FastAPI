import { Link, useNavigate } from 'react-router-dom'
import { Moon, Sun, LogOut, Library } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar({ darkMode, onToggleDark }) {
  const { isAuthenticated, signOut } = useAuth()
  const navigate = useNavigate()

  const handleSignOut = () => {
    signOut()
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-paper/80 dark:bg-ink/80 border-b border-black/5 dark:border-white/10">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="w-8 h-8 rounded-xl bg-spine-gradient flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <Library size={16} className="text-white" strokeWidth={2.5} />
          </span>
          <span className="font-display font-bold text-lg tracking-tight">Stacks</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleDark}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-9 h-9 rounded-full flex items-center justify-center text-ink/60 dark:text-paper/60 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            {darkMode ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          {isAuthenticated ? (
            <button
              onClick={handleSignOut}
              className="flex items-center gap-1.5 text-sm font-semibold px-3.5 py-2 rounded-full text-ink/70 dark:text-paper/70 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              <LogOut size={15} />
              Sign out
            </button>
          ) : (
            <Link
              to="/login"
              className="text-sm font-semibold px-4 py-2 rounded-full text-white bg-spine-gradient hover:opacity-90 transition-opacity"
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
