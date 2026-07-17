import { motion } from 'framer-motion'
import { Pencil, Trash2, BookOpen } from 'lucide-react'

// A small set of accent tones cycled across cards so the shelf doesn't feel monotone,
// all drawn from the same pink -> red -> amber family as the app's signature gradient.
const SPINE_TONES = ['#EC0C6D', '#FC3C44', '#FF7A45', '#C22630', '#A8004E']

export default function BookCard({ book, index, canEdit, onEdit, onDelete }) {
  const tone = SPINE_TONES[index % SPINE_TONES.length]

  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2 }}
      className="group flex items-stretch bg-white dark:bg-ink-light rounded-3xl border border-black/5 dark:border-white/10 shadow-sm hover:shadow-md hover:border-black/10 dark:hover:border-white/20 transition-all overflow-hidden"
    >
      {/* Spine accent */}
      <div className="w-1.5 shrink-0" style={{ backgroundColor: tone }} />

      <div className="flex-1 min-w-0 p-5 flex items-center gap-4">
        <div className="w-10 h-10 rounded-2xl shrink-0 flex items-center justify-center bg-black/5 dark:bg-white/5">
          <BookOpen size={17} style={{ color: tone }} />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="font-display font-semibold text-[17px] leading-snug truncate">
            {book.title}
          </h3>
          <p className="text-sm text-ink/60 dark:text-paper/60 truncate">
            {book.author}
          </p>
        </div>

        <div className="hidden sm:flex flex-col items-end shrink-0 text-right">
          <span className="text-sm font-mono font-semibold">{book.num_of_pages}</span>
          <span className="text-[11px] uppercase tracking-wide text-ink/40 dark:text-paper/40">
            pages
          </span>
        </div>

        {canEdit && (
          <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
            <button
              onClick={() => onEdit(book)}
              aria-label={`Edit ${book.title}`}
              className="w-8 h-8 rounded-full flex items-center justify-center text-ink/50 dark:text-paper/50 hover:bg-black/5 dark:hover:bg-white/10 hover:text-ink dark:hover:text-paper transition-colors"
            >
              <Pencil size={14} />
            </button>
            <button
              onClick={() => onDelete(book)}
              aria-label={`Delete ${book.title}`}
              className="w-8 h-8 rounded-full flex items-center justify-center text-ink/50 dark:text-paper/50 hover:bg-primary/10 hover:text-primary transition-colors"
            >
              <Trash2 size={14} />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  )
}
