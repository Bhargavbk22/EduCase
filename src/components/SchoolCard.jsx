import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaChevronRight } from 'react-icons/fa'

export default function SchoolCard({ school, onSelect }) {
  return (
    <motion.button
      layout
      whileHover={{ y: -6, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="group relative w-full rounded-3xl border border-white/10 bg-white/10 p-6 text-left shadow-soft backdrop-blur-xl transition duration-300 hover:border-white/20 hover:bg-white/15"
      onClick={() => onSelect(school)}
      type="button"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="mb-2 text-xl font-semibold text-slate-100">{school.name}</h3>
          <p className="text-sm text-slate-400">{school.address || 'Address not available'}</p>
        </div>
        <div className="rounded-3xl bg-slate-950/50 px-4 py-2 text-right text-sm text-slate-100 ring-1 ring-white/10">
          <p className="font-semibold text-white">{school.distance?.toFixed(1)} km</p>
          <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Distance</p>
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between text-sm text-slate-300">
        <span className="inline-flex items-center gap-2 text-slate-300">
          <FaMapMarkerAlt className="text-cyan-300" /> Nearby
        </span>
        <span className="inline-flex items-center gap-2 text-cyan-200 opacity-0 transition duration-300 group-hover:opacity-100">
          Details <FaChevronRight />
        </span>
      </div>
    </motion.button>
  )
}
