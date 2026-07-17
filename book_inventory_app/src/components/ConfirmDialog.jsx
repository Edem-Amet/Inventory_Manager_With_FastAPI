import { motion, AnimatePresence } from 'framer-motion'

export default function ConfirmDialog({ open, title, message, onCancel, onConfirm }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40 backdrop-blur-sm"
          onClick={onCancel}
        >
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-paper dark:bg-ink-light rounded-3xl border border-black/5 dark:border-white/10 shadow-xl p-6"
          >
            <h2 className="font-display font-bold text-lg mb-2">{title}</h2>
            <p className="text-sm text-ink/60 dark:text-paper/60 mb-6">{message}</p>
            <div className="flex gap-3">
              <button
                onClick={onCancel}
                className="flex-1 py-2.5 rounded-2xl text-sm font-semibold text-ink/70 dark:text-paper/70 border border-black/10 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={onConfirm}
                className="flex-1 py-2.5 rounded-2xl text-sm font-semibold text-white bg-primary hover:bg-primary-dark transition-colors"
              >
                Delete
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
