import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL || ''

const client = axios.create({
  baseURL,
  timeout: 12000,
})

export async function listSchools(latitude, longitude) {
  const response = await client.get('/listSchools', {
    params: { latitude, longitude },
  })
  return response.data.data.schools || []
}

export async function addSchool(payload) {
  const response = await client.post('/addSchool', payload)
  return response.data
}

export function sortSchools(schools, sortOption) {
  if (!Array.isArray(schools)) return []
  const sorted = [...schools]
  if (sortOption === 'distance') {
    return sorted.sort((a, b) => (a.distance ?? 0) - (b.distance ?? 0))
  }
  if (sortOption === 'alphabetical') {
    return sorted.sort((a, b) => a.name.localeCompare(b.name))
  }
  return sorted
}
