import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { getCoordinates } from '../services/geocode'
import { listSchools, sortSchools } from '../services/api'
import Loader from '../components/Loader'
import SchoolCard from '../components/SchoolCard'
import MapView from '../components/MapView'
import { FaSearch, FaFilter, FaSlidersH, FaMapMarkedAlt } from 'react-icons/fa'

const SORT_OPTIONS = [
  { key: 'distance', label: 'Nearest first' },
  { key: 'alphabetical', label: 'Alphabetical' },
]

export default function Home() {
  const [query, setQuery] = useState('')
  const [locationLabel, setLocationLabel] = useState('')
  const [userLocation, setUserLocation] = useState(null)
  const [schools, setSchools] = useState([])
  const [searching, setSearching] = useState(false)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('')
  const [sortOption, setSortOption] = useState('distance')
  const [page, setPage] = useState(1)
  const navigate = useNavigate()

  useEffect(() => {
    if (filter || sortOption || schools.length) {
      setPage(1)
    }
  }, [filter, sortOption])

  const filteredSchools = useMemo(() => {
    const matched = schools.filter((school) =>
      school.name.toLowerCase().includes(filter.toLowerCase()),
    )
    return sortSchools(matched, sortOption)
  }, [schools, filter, sortOption])

  const visibleSchools = filteredSchools.slice(0, page * 6)
  const hasMore = visibleSchools.length < filteredSchools.length

  const handleSearch = async (event) => {
    event.preventDefault()
    if (!query.trim()) {
      setError('Please enter a location to search nearby schools.')
      return
    }

    setSearching(true)
    setError('')
    setSchools([])
    setPage(1)

    try {
      const place = await getCoordinates(query)
      setLocationLabel(place.formatted)
      setUserLocation({ latitude: place.latitude, longitude: place.longitude })
      const data = await listSchools(place.latitude, place.longitude)
      const sorted = sortSchools(data, 'distance')
      setSchools(sorted)
    } catch (err) {
      setError(err.message || 'Unable to fetch nearby schools. Please try again.')
    } finally {
      setSearching(false)
    }
  }

  const openDetails = (school) => {
    navigate(`/school/${encodeURIComponent(school.id ?? school.name)}`, { state: { school } })
  }

  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950/95 p-10 shadow-glow backdrop-blur-xl lg:p-16">
        <div className="absolute inset-0 bg-hero opacity-60" />
        <div className="relative z-10 grid gap-8 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
          <div className="max-w-2xl space-y-6 text-white">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-cyan-200 backdrop-blur-xl">
              <FaMapMarkedAlt /> School Map Finder
            </span>
            <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              Discover trusted schools near you .
            </h1>
            <p className="max-w-xl text-lg text-slate-300">
              Search by city or area, view schools ordered by distance, and explore all results on an interactive map.
            </p>
            <form onSubmit={handleSearch} className="space-y-5">
              <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950/70 px-5 py-4 shadow-soft transition focus-within:border-cyan-300/70 hover:border-cyan-300/50">
                <div className="pointer-events-none absolute inset-y-0 left-5 flex items-center text-cyan-300">
                  <FaSearch />
                </div>
                <input
                  className="w-full bg-transparent pl-12 text-lg text-slate-100 outline-none placeholder:text-slate-500"
                  placeholder="Enter location (e.g., Bangalore)"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-3xl bg-gradient-to-r from-cyan-400 to-blue-600 px-7 py-3 text-base font-semibold text-slate-950 shadow-glow transition duration-300 hover:scale-[1.01] hover:shadow-xl"
              >
                {searching ? 'Searching...' : 'Find Schools Nearby'}
              </button>
            </form>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/60 p-6 shadow-soft backdrop-blur-xl">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Live status</p>
                <h2 className="text-3xl font-semibold text-white">{schools.length}</h2>
              </div>
              <div className="rounded-3xl bg-white/5 px-4 py-3 text-sm text-slate-200">
                {locationLabel || 'Search a location to begin'}
              </div>
            </div>
            <div className="grid gap-4 text-sm text-slate-300 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <p className="text-slate-400">Filter</p>
                <div className="mt-3 flex items-center gap-3">
                  <FaFilter className="text-cyan-300" />
                  <input
                    className="w-full rounded-2xl bg-slate-950/80 px-3 py-2 text-sm text-white outline-none ring-1 ring-white/5 focus:ring-cyan-300"
                    placeholder="Search school name"
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                  />
                </div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <p className="text-slate-400">Sort</p>
                <div className="mt-3 flex items-center gap-3">
                  <FaSlidersH className="text-cyan-300" />
                  <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                    className="w-full rounded-2xl bg-slate-950/80 px-3 py-2 text-sm text-white outline-none ring-1 ring-white/5 focus:ring-cyan-300"
                  >
                    {SORT_OPTIONS.map((option) => (
                      <option key={option.key} value={option.key}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-10 xl:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <div className="flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 shadow-soft backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Results</p>
              <h2 className="text-2xl font-semibold text-white">Nearby schools</h2>
            </div>
            <p className="text-sm text-slate-400">Showing {visibleSchools.length} of {filteredSchools.length} results</p>
          </div>

          {searching && <Loader label="Finding the best schools…" />}
          {error && (
            <div className="rounded-3xl border border-red-500/25 bg-red-500/10 p-6 text-red-100">
              {error}
            </div>
          )}
          {!searching && !error && filteredSchools.length === 0 && locationLabel && (
            <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-950/70 p-10 text-center text-slate-400">
              <p className="mb-2 text-lg font-semibold text-white">No schools found</p>
              <p>Try broadening the search or checking another location.</p>
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            {visibleSchools.map((school) => (
              <SchoolCard key={school.id ?? school.name} school={school} onSelect={openDetails} />
            ))}
          </div>

          {hasMore && (
            <button
              className="mx-auto block rounded-3xl bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
              onClick={() => setPage((prev) => prev + 1)}
              type="button"
            >
              Load more schools
            </button>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="space-y-6"
        >
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 shadow-soft backdrop-blur-xl">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-slate-400">Map view</p>
                <h3 className="text-xl font-semibold text-white">Campus map</h3>
              </div>
            </div>
            <MapView userLocation={userLocation} schools={visibleSchools} />
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 shadow-soft backdrop-blur-xl">
            <h3 className="text-xl font-semibold text-white">Search tips</h3>
            <ul className="mt-4 space-y-3 text-slate-400">
              <li>• Use a district, city or locality for better results.</li>
              <li>• Filter by school name once schools are available.</li>
              <li>• Click a card to view full details and coordinates.</li>
            </ul>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
