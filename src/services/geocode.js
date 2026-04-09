import axios from 'axios'

const apiKey = import.meta.env.VITE_OPENCAGE_API_KEY

export async function getCoordinates(placeName) {
  if (!apiKey) {
    throw new Error('OpenCage API key is missing in .env')
  }

  const response = await axios.get('https://api.opencagedata.com/geocode/v1/json', {
    params: {
      q: placeName,
      key: apiKey,
      limit: 1,
      language: 'en',
    },
  })

  const result = response.data?.results?.[0]
  if (!result) {
    throw new Error('Unable to find coordinates for that location.')
  }

  return {
    latitude: result.geometry.lat,
    longitude: result.geometry.lng,
    formatted: result.formatted,
  }
}
