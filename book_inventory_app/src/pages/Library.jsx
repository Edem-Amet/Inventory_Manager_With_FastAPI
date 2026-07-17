import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, Search, BookOpen } from 'lucide-react'
import * as api from '../api/client'
import { useAuth } from '../context/AuthContext.jsx'
import BookCard from '../components/BookCard.jsx'
import BookModal from '../components/BookModal.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'

export default function Library() {
  const { isAuthenticated } = useAuth()

  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [query, setQuery] = useState('')

  const [modalOpen, setModalOpen] = useState(false)
  const [editingBook, setEditingBook] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const fetchBooks = async () => {
    setLoading(true)
    setLoadError('')
    try {
      const { data } = await api.getBooks()
      setBooks(data)
    } catch (err) {
      setLoadError('Could not reach the library. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBooks()
  }, [])

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return books
    return books.filter(
      (b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
    )
  }, [books, query])

  const totalPages = useMemo(
    () => books.reduce((sum, b) => sum + b.num_of_pages, 0),
    [books]
  )

  const openAddModal = () => {
    setEditingBook(null)
    setModalOpen(true)
  }

  const openEditModal = (book) => {
    setEditingBook(book)
    setModalOpen(true)
  }

  const handleSubmitBook = async (values) => {
    if (editingBook) {
      const { data } = await api.updateBook(editingBook.id, values)
      setBooks((prev) => prev.map((b) => (b.id === data.id ? data : b)))
    } else {
      const { data } = await api.createBook(values)
      setBooks((prev) => [data, ...prev])
    }
    setModalOpen(false)
  }

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return
    await api.deleteBook(deleteTarget.id)
    setBooks((prev) => prev.filter((b) => b.id !== deleteTarget.id))
    setDeleteTarget(null)
  }

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-8">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-spine-gradient px-6 sm:px-10 py-10 mb-8">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <p className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-2">
              Your library
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white leading-tight">
              {books.length} {books.length === 1 ? 'book' : 'books'} on the shelf
            </h1>
            <p className="text-white/80 text-sm mt-2">
              {totalPages.toLocaleString()} pages, cover to cover.
            </p>
          </div>

          {isAuthenticated && (
            <button
              onClick={openAddModal}
              className="inline-flex items-center gap-2 self-start bg-white text-primary font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-white/90 transition-colors shadow-sm"
            >
              <Plus size={16} strokeWidth={2.5} />
              Add a book
            </button>
          )}
        </div>

        {/* Signature "spine wall" motif, echoing a shelf of book spines */}
        <div className="absolute inset-y-0 right-0 w-1/2 flex items-end gap-1.5 px-6 pointer-events-none opacity-40 sm:opacity-60">
          {[38, 62, 45, 80, 30, 55, 70, 42, 60, 35, 50, 66].map((h, i) => (
            <div
              key={i}
              className="w-3 sm:w-4 rounded-t-sm bg-white/70"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search
          size={16}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/30 dark:text-paper/30"
        />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by title or author…"
          className="w-full pl-11 pr-4 py-3 rounded-2xl border border-black/5 dark:border-white/10 bg-white dark:bg-ink-light shadow-sm focus:border-primary outline-none transition-colors"
        />
      </div>

      {/* States */}
      {loading && (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-[76px] rounded-3xl bg-white dark:bg-ink-light border border-black/5 dark:border-white/10 animate-pulse"
            />
          ))}
        </div>
      )}

      {!loading && loadError && (
        <div className="text-center py-16 rounded-3xl border border-dashed border-black/10 dark:border-white/15">
          <p className="font-semibold mb-1">{loadError}</p>
          <button
            onClick={fetchBooks}
            className="text-sm font-semibold text-primary hover:underline mt-2"
          >
            Try again
          </button>
        </div>
      )}

      {!loading && !loadError && filteredBooks.length === 0 && (
        <div className="text-center py-16 rounded-3xl border border-dashed border-black/10 dark:border-white/15">
          <BookOpen size={28} className="mx-auto mb-3 text-ink/20 dark:text-paper/20" />
          <p className="font-display font-semibold text-lg mb-1">
            {books.length === 0 ? 'The shelf is empty' : 'No matches'}
          </p>
          <p className="text-sm text-ink/50 dark:text-paper/50">
            {books.length === 0
              ? isAuthenticated
                ? 'Add your first book to get started.'
                : 'Sign in to start building the inventory.'
              : 'Try a different search.'}
          </p>
        </div>
      )}

      {!loading && !loadError && filteredBooks.length > 0 && (
        <div className="space-y-3">
          <AnimatePresence initial={false}>
            {filteredBooks.map((book, i) => (
              <BookCard
                key={book.id}
                book={book}
                index={i}
                canEdit={isAuthenticated}
                onEdit={openEditModal}
                onDelete={setDeleteTarget}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      <BookModal
        open={modalOpen}
        book={editingBook}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmitBook}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Remove this book?"
        message={
          deleteTarget
            ? `"${deleteTarget.title}" will be removed from the inventory. This can't be undone.`
            : ''
        }
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
