import { motion } from 'framer-motion'

export default function Loader({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-12 text-slate-400">
      <motion.div
        className="h-16 w-16 rounded-full border-4 border-t-transparent border-white/20 border-b-white/60"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.1, ease: 'linear' }}
      />
      <span className="text-sm font-medium tracking-wide">{label}</span>
    </div>
  )
}
