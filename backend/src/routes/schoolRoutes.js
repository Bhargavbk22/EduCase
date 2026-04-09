import express from 'express'
import * as schoolController from '../controllers/schoolController.js'
import {
  validateAddSchool,
  validateListSchools,
  handleValidationErrors,
} from '../middlewares/validators.js'

const router = express.Router()

/**
 * POST /addSchool
 * Add a new school with validation
 */
router.post('/addSchool', validateAddSchool, handleValidationErrors, schoolController.addSchool)

/**
 * GET /listSchools
 * Get all schools with distance calculation from user location
 * Query params: latitude, longitude, page, limit, search
 */
router.get(
  '/listSchools',
  validateListSchools,
  handleValidationErrors,
  schoolController.listSchools,
)

/**
 * GET /schools/:id
 * Get specific school by ID
 */
router.get('/schools/:id', schoolController.getSchoolById)

/**
 * DELETE /schools/:id
 * Delete a school
 */
router.delete('/schools/:id', schoolController.deleteSchoolById)

export default router
