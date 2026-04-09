import pool from '../config/database.js'
import { calculateDistance } from '../utils/helpers.js'

/**
 * Create a new school
 * @param {Object} data - School data (name, address, latitude, longitude)
 * @returns {Promise<Object>} Created school
 */
export async function createSchool(data) {
  const connection = await pool.getConnection()
  try {
    const [result] = await connection.query(
      'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)',
      [data.name, data.address, data.latitude, data.longitude],
    )
    return { id: result.insertId, ...data }
  } finally {
    connection.release()
  }
}

/**
 * Get all schools with distance calculation from user location
 * @param {number} userLat - User latitude
 * @param {number} userLng - User longitude
 * @param {number} limit - Pagination limit
 * @param {number} offset - Pagination offset
 * @param {string} search - Search filter
 * @returns {Promise<Array>} Schools with distance
 */
export async function getAllSchools(userLat, userLng, limit = 10, offset = 0, search = '') {
  const connection = await pool.getConnection()
  try {
    let query = 'SELECT * FROM schools'
    const params = []

    if (search) {
      query += ' WHERE name LIKE ? OR address LIKE ?'
      params.push(`%${search}%`, `%${search}%`)
    }

    query += ' ORDER BY id DESC LIMIT ? OFFSET ?'
    params.push(limit, offset)

    const [rows] = await connection.query(query, params)

    // Add distance calculation to each school
    return rows.map((school) => ({
      ...school,
      distance: calculateDistance(userLat, userLng, school.latitude, school.longitude),
    }))
  } finally {
    connection.release()
  }
}

/**
 * Get total count of schools
 * @returns {Promise<number>} Total schools count
 */
export async function getSchoolsCount() {
  const connection = await pool.getConnection()
  try {
    const [result] = await connection.query('SELECT COUNT(*) as count FROM schools')
    return result[0].count
  } finally {
    connection.release()
  }
}

/**
 * Get school by ID
 * @param {number} id - School ID
 * @returns {Promise<Object|null>} School or null
 */
export async function getSchoolById(id) {
  const connection = await pool.getConnection()
  try {
    const [rows] = await connection.query('SELECT * FROM schools WHERE id = ?', [id])
    return rows.length > 0 ? rows[0] : null
  } finally {
    connection.release()
  }
}

/**
 * Update school
 * @param {number} id - School ID
 * @param {Object} data - Update data
 * @returns {Promise<boolean>} Success status
 */
export async function updateSchool(id, data) {
  const connection = await pool.getConnection()
  try {
    const [result] = await connection.query(
      'UPDATE schools SET name = ?, address = ?, latitude = ?, longitude = ? WHERE id = ?',
      [data.name, data.address, data.latitude, data.longitude, id],
    )
    return result.affectedRows > 0
  } finally {
    connection.release()
  }
}

/**
 * Delete school
 * @param {number} id - School ID
 * @returns {Promise<boolean>} Success status
 */
export async function deleteSchool(id) {
  const connection = await pool.getConnection()
  try {
    const [result] = await connection.query('DELETE FROM schools WHERE id = ?', [id])
    return result.affectedRows > 0
  } finally {
    connection.release()
  }
}
