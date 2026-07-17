import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Library } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await signIn(email, password)
      navigate('/')
    } catch (err) {
      setError(
        err?.response?.data?.detail || 'Could not sign in. Check your credentials.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-8 text-center">
          <span className="w-12 h-12 rounded-2xl bg-spine-gradient flex items-center justify-center mb-4 shadow-sm">
            <Library size={22} className="text-white" strokeWidth={2.5} />
          </span>
          <h1 className="font-display font-bold text-2xl">Welcome back</h1>
          <p className="text-sm text-ink/50 dark:text-paper/50 mt-1">
            Sign in to manage the shelf.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink/50 dark:text-paper/50 mb-1.5">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-ink-light focus:border-primary outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink/50 dark:text-paper/50 mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-ink-light focus:border-primary outline-none transition-colors"
            />
          </div>

          {error && <p className="text-sm text-primary font-medium">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 rounded-2xl text-sm font-semibold text-white bg-spine-gradient hover:opacity-90 disabled:opacity-60 transition-opacity"
          >
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className="text-sm text-center text-ink/50 dark:text-paper/50 mt-6">
          New here?{' '}
          <Link to="/register" className="font-semibold text-primary hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  )
}
