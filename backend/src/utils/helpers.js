/**
 * Calculate distance between two locations using Haversine formula
 * @param {number} lat1 - Latitude of point 1
 * @param {number} lon1 - Longitude of point 1
 * @param {number} lat2 - Latitude of point 2
 * @param {number} lon2 - Longitude of point 2
 * @returns {number} Distance in kilometers
 */
export function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371 // Earth's radius in kilometers
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const distance = R * c
  return Math.round(distance * 100) / 100 // Round to 2 decimal places
}

/**
 * Convert degrees to radians
 * @param {number} degrees - Angle in degrees
 * @returns {number} Angle in radians
 */
function toRad(degrees) {
  return degrees * (Math.PI / 180)
}

/**
 * Validate latitude
 * @param {number} lat - Latitude value
 * @returns {boolean} Valid status
 */
export function isValidLatitude(lat) {
  const num = Number(lat)
  return !Number.isNaN(num) && num >= -90 && num <= 90
}

/**
 * Validate longitude
 * @param {number} lng - Longitude value
 * @returns {boolean} Valid status
 */
export function isValidLongitude(lng) {
  const num = Number(lng)
  return !Number.isNaN(num) && num >= -180 && num <= 180
}

/**
 * Format success response
 * @param {any} data - Response data
 * @param {string} message - Success message
 * @returns {Object} Formatted response
 */
export function successResponse(data, message = 'Success') {
  return {
    success: true,
    message,
    data,
  }
}

/**
 * Format error response
 * @param {string} message - Error message
 * @param {number} statusCode - HTTP status code
 * @returns {Object} Formatted response
 */
export function errorResponse(message, statusCode = 400) {
  return {
    success: false,
    message,
    statusCode,
  }
}

/**
 * Calculate pagination values
 * @param {number} page - Page number (1-indexed)
 * @param {number} limit - Items per page
 * @returns {Object} { limit, offset }
 */
export function calculatePagination(page = 1, limit = 10) {
  const pageNum = Math.max(1, parseInt(page) || 1)
  const limitNum = Math.min(100, Math.max(1, parseInt(limit) || 10))
  return {
    limit: limitNum,
    offset: (pageNum - 1) * limitNum,
    page: pageNum,
  }
}
