import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { addSchool } from '../services/api'
import { FaCheckCircle, FaUniversity, FaMapMarkerAlt, FaGlobe } from 'react-icons/fa'

const initialForm = {
  name: '',
  address: '',
  latitude: '',
  longitude: '',
}

export default function AddSchool() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [submitError, setSubmitError] = useState('')

  const isValid = useMemo(() => {
    return form.name.trim() && form.address.trim() && form.latitude && form.longitude
  }, [form])

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Name is required.'
    if (!form.address.trim()) nextErrors.address = 'Address is required.'
    if (!form.latitude || Number.isNaN(Number(form.latitude))) nextErrors.latitude = 'Valid latitude required.'
    if (!form.longitude || Number.isNaN(Number(form.longitude))) nextErrors.longitude = 'Valid longitude required.'

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      setSubmitError('Please fix highlighted fields before submitting.')
      return
    }

    setLoading(true)
    setSubmitError('')
    setSuccess('')

    try {
      await addSchool({
        name: form.name,
        address: form.address,
        latitude: Number(form.latitude),
        longitude: Number(form.longitude),
      })
      setSuccess('School added successfully!')
      setForm(initialForm)
    } catch (err) {
      setSubmitError(err.message || 'Unable to add the school. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="space-y-8"
    >
      <div className="rounded-[2.5rem] border border-white/10 bg-slate-950/70 p-8 shadow-glow backdrop-blur-xl sm:p-10">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Add a school</p>
          <h1 className="text-4xl font-semibold text-white">Create a new school entry</h1>
          <p className="max-w-2xl text-slate-400">
            Use this form to add a school with coordinates. The interface includes validation animations and success feedback.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-6 rounded-[2.5rem] border border-white/10 bg-slate-950/70 p-8 shadow-soft backdrop-blur-xl sm:p-10">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-200" htmlFor="name">School name</label>
            <div className="relative rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 transition focus-within:border-cyan-300/70">
              <FaUniversity className="absolute left-4 top-4 text-cyan-300" />
              <input
                id="name"
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="w-full rounded-3xl bg-transparent pl-11 text-slate-100 outline-none"
                placeholder="Enter school name"
              />
            </div>
            {errors.name && <p className="text-sm text-rose-400">{errors.name}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-200" htmlFor="address">Address</label>
            <div className="relative rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 transition focus-within:border-cyan-300/70">
              <FaMapMarkerAlt className="absolute left-4 top-4 text-cyan-300" />
              <input
                id="address"
                value={form.address}
                onChange={(e) => handleChange('address', e.target.value)}
                className="w-full rounded-3xl bg-transparent pl-11 text-slate-100 outline-none"
                placeholder="Enter school address"
              />
            </div>
            {errors.address && <p className="text-sm text-rose-400">{errors.address}</p>}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-200" htmlFor="latitude">Latitude</label>
            <div className="relative rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 transition focus-within:border-cyan-300/70">
              <FaGlobe className="absolute left-4 top-4 text-cyan-300" />
              <input
                id="latitude"
                value={form.latitude}
                onChange={(e) => handleChange('latitude', e.target.value)}
                className="w-full rounded-3xl bg-transparent pl-11 text-slate-100 outline-none"
                placeholder="e.g. 12.9716"
              />
            </div>
            {errors.latitude && <p className="text-sm text-rose-400">{errors.latitude}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-200" htmlFor="longitude">Longitude</label>
            <div className="relative rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 transition focus-within:border-cyan-300/70">
              <FaGlobe className="absolute left-4 top-4 text-cyan-300" />
              <input
                id="longitude"
                value={form.longitude}
                onChange={(e) => handleChange('longitude', e.target.value)}
                className="w-full rounded-3xl bg-transparent pl-11 text-slate-100 outline-none"
                placeholder="e.g. 77.5946"
              />
            </div>
            {errors.longitude && <p className="text-sm text-rose-400">{errors.longitude}</p>}
          </div>
        </div>

        <div className="space-y-4">
          <button
            type="submit"
            disabled={!isValid || loading}
            className="inline-flex items-center justify-center rounded-3xl bg-gradient-to-r from-cyan-400 to-blue-600 px-6 py-3 text-base font-semibold text-slate-950 transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Saving...' : 'Add School'}
          </button>
          {submitError && <p className="text-sm text-rose-400">{submitError}</p>}
          {success && (
            <div className="rounded-3xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-emerald-100">
              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-emerald-300" />
                <p>{success}</p>
              </div>
            </div>
          )}
        </div>
      </form>
    </motion.div>
  )
}
