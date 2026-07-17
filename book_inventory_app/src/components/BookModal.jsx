import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

const emptyForm = { title: '', author: '', num_of_pages: '' }

export default function BookModal({ open, book, onClose, onSubmit }) {
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (open) {
      setForm(
        book
          ? { title: book.title, author: book.author, num_of_pages: book.num_of_pages }
          : emptyForm
      )
      setError('')
    }
  }, [open, book])

  const handleChange = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!form.title.trim() || !form.author.trim() || !form.num_of_pages) {
      setError('Every field is required.')
      return
    }

    setSubmitting(true)
    try {
      await onSubmit({
        title: form.title.trim(),
        author: form.author.trim(),
        num_of_pages: Number(form.num_of_pages),
      })
    } catch (err) {
      setError(err?.response?.data?.detail || 'Something went wrong. Try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.form
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSubmit}
            className="w-full max-w-md bg-paper dark:bg-ink-light rounded-3xl border border-black/5 dark:border-white/10 shadow-xl p-6"
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display font-bold text-xl">
                {book ? 'Edit book' : 'Add a book'}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="w-8 h-8 rounded-full flex items-center justify-center text-ink/50 dark:text-paper/50 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-ink/50 dark:text-paper/50 mb-1.5">
                  Title
                </label>
                <input
                  autoFocus
                  value={form.title}
                  onChange={handleChange('title')}
                  placeholder="The Name of the Wind"
                  className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-ink focus:border-primary outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-ink/50 dark:text-paper/50 mb-1.5">
                  Author
                </label>
                <input
                  value={form.author}
                  onChange={handleChange('author')}
                  placeholder="Patrick Rothfuss"
                  className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-ink focus:border-primary outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-ink/50 dark:text-paper/50 mb-1.5">
                  Pages
                </label>
                <input
                  type="number"
                  min="1"
                  value={form.num_of_pages}
                  onChange={handleChange('num_of_pages')}
                  placeholder="662"
                  className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-ink focus:border-primary outline-none transition-colors"
                />
              </div>
            </div>

            {error && (
              <p className="text-sm text-primary font-medium mt-4">{error}</p>
            )}

            <div className="flex gap-3 mt-6">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 rounded-2xl text-sm font-semibold text-ink/70 dark:text-paper/70 border border-black/10 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 py-2.5 rounded-2xl text-sm font-semibold text-white bg-spine-gradient hover:opacity-90 disabled:opacity-60 transition-opacity"
              >
                {submitting ? 'Saving…' : book ? 'Save changes' : 'Add to shelf'}
              </button>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
