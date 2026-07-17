import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center text-center px-5">
      <p className="font-display font-extrabold text-6xl mb-3">404</p>
      <p className="text-ink/60 dark:text-paper/60 mb-6">
        This page isn't on the shelf.
      </p>
      <Link
        to="/"
        className="text-sm font-semibold px-5 py-2.5 rounded-full text-white bg-spine-gradient hover:opacity-90 transition-opacity"
      >
        Back to the library
      </Link>
    </div>
  )
}
