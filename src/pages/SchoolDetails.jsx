import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { FaArrowLeft, FaMapMarkerAlt, FaRulerCombined } from 'react-icons/fa'

export default function SchoolDetails() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const { id } = useParams()
  const school = state?.school

  useEffect(() => {
    if (!school) {
      document.title = `School details`;
    }
  }, [school])

  if (!school) {
    return (
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-10 text-center text-slate-300 shadow-soft backdrop-blur-xl">
        <h2 className="mb-4 text-2xl font-semibold text-white">School not found</h2>
        <p className="mb-6">A detailed school entry is only available from the search results page.</p>
        <button
          className="rounded-full bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-200 ring-1 ring-cyan-300/20 transition hover:bg-cyan-400/15"
          onClick={() => navigate('/')}
          type="button"
        >
          Return home
        </button>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="space-y-8"
    >
      <div className="rounded-[2.5rem] border border-white/10 bg-slate-950/70 p-8 shadow-glow backdrop-blur-xl sm:p-10">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-3 text-sm font-semibold text-slate-300 transition hover:text-white"
        >
          <FaArrowLeft /> Back to results
        </button>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-cyan-400/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-cyan-200">
                School overview
              </span>
              <h1 className="text-4xl font-semibold text-white">{school.name}</h1>
              <p className="max-w-2xl text-slate-400">Full details for the selected school along with exact coordinates and distance.</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-6">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Address</p>
                <p className="mt-3 text-lg text-slate-100">{school.address || 'Not available'}</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-6">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Distance</p>
                <p className="mt-3 text-lg text-slate-100">{school.distance?.toFixed(2)} km</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft">
            <div className="space-y-5">
              <div className="flex items-center gap-3 text-slate-400">
                <FaMapMarkerAlt className="text-cyan-300" />
                <span>Coordinates</span>
              </div>
              <div className="space-y-3 rounded-3xl bg-slate-900/80 p-5 text-slate-200">
                <p><span className="font-semibold text-white">Latitude:</span> {school.latitude}</p>
                <p><span className="font-semibold text-white">Longitude:</span> {school.longitude}</p>
                <p><span className="font-semibold text-white">ID:</span> {id}</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5 text-slate-300">
                <div className="flex items-center gap-3 text-slate-100">
                  <FaRulerCombined className="text-cyan-300" />
                  <span>Verified distance data from backend.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
