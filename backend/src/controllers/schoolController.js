import * as schoolModel from '../models/schoolModel.js'
import { calculateDistance, successResponse, calculatePagination } from '../utils/helpers.js'

/**
 * Add a new school
 * POST /addSchool
 */
export async function addSchool(req, res, next) {
  try {
    const { name, address, latitude, longitude } = req.body

    const newSchool = await schoolModel.createSchool({
      name,
      address,
      latitude: parseFloat(latitude),
      longitude: parseFloat(longitude),
    })

    return res.status(201).json(
      successResponse(
        {
          id: newSchool.id,
          name: newSchool.name,
          address: newSchool.address,
          latitude: newSchool.latitude,
          longitude: newSchool.longitude,
          createdAt: new Date().toISOString(),
        },
        'School added successfully',
      ),
    )
  } catch (error) {
    console.error('Error adding school:', error)
    next(error)
  }
}

/**
 * Get all schools with distance calculation
 * GET /listSchools?latitude=xx&longitude=yy&page=1&limit=10&search=query
 */
export async function listSchools(req, res, next) {
  try {
    const { latitude, longitude, page, limit, search } = req.query

    const userLat = parseFloat(latitude)
    const userLng = parseFloat(longitude)

    const { limit: pageLimit, offset } = calculatePagination(page, limit)

    // Get schools with search filter
    const schools = await schoolModel.getAllSchools(
      userLat,
      userLng,
      pageLimit,
      offset,
      search || '',
    )

    // Sort by distance (ascending - nearest first)
    const sortedSchools = schools.sort((a, b) => a.distance - b.distance)

    // Get total count for pagination metadata
    const total = await schoolModel.getSchoolsCount()

    return res.status(200).json(
      successResponse(
        {
          schools: sortedSchools.map((school) => ({
            id: school.id,
            name: school.name,
            address: school.address,
            latitude: school.latitude,
            longitude: school.longitude,
            distance: school.distance,
            createdAt: school.created_at,
          })),
          pagination: {
            page: parseInt(page, 10) || 1,
            limit: pageLimit,
            total,
            hasMore: offset + pageLimit < total,
          },
          userLocation: {
            latitude: userLat,
            longitude: userLng,
          },
        },
        `Found ${sortedSchools.length} nearby schools`,
      ),
    )
  } catch (error) {
    console.error('Error listing schools:', error)
    next(error)
  }
}

/**
 * Get school by ID
 * GET /schools/:id
 */
export async function getSchoolById(req, res, next) {
  try {
    const { id } = req.params

    const school = await schoolModel.getSchoolById(id)

    if (!school) {
      return res.status(404).json({
        success: false,
        message: 'School not found',
      })
    }

    return res.status(200).json(
      successResponse(
        {
          id: school.id,
          name: school.name,
          address: school.address,
          latitude: school.latitude,
          longitude: school.longitude,
          createdAt: school.created_at,
        },
        'School retrieved successfully',
      ),
    )
  } catch (error) {
    console.error('Error retrieving school:', error)
    next(error)
  }
}

/**
 * Delete school
 * DELETE /schools/:id
 */
export async function deleteSchoolById(req, res, next) {
  try {
    const { id } = req.params

    const deleted = await schoolModel.deleteSchool(id)

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'School not found',
      })
    }

    return res.status(200).json(
      successResponse(null, 'School deleted successfully'),
    )
  } catch (error) {
    console.error('Error deleting school:', error)
    next(error)
  }
}
