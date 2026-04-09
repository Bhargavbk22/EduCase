import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'
import morgan from 'morgan'
import rateLimit from 'express-rate-limit'
import swaggerJsdoc from 'swagger-jsdoc'
import swaggerUiExpress from 'swagger-ui-express'
import dotenv from 'dotenv'

import schoolRoutes from './routes/schoolRoutes.js'
import { globalErrorHandler, notFoundHandler } from './middlewares/validators.js'

dotenv.config()

const app = express()

// Trust proxy for rate limiting behind reverse proxy
app.set('trust proxy', 1)

// Middleware: CORS
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  }),
)

// Middleware: Logging
app.use(morgan('combined'))

// Middleware: Body parsing
app.use(bodyParser.json({ limit: '10mb' }))
app.use(bodyParser.urlencoded({ limit: '10mb', extended: true }))

// Rate limiting middleware
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || 900000), // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || 100), // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
})

// Apply rate limiting to all requests
app.use(limiter)

// Swagger configuration
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'School Management System API',
      version: '1.0.0',
      description: 'API for managing schools with distance calculation and location-based search',
      contact: {
        name: 'API Support',
        email: 'support@example.com',
      },
    },
    servers: [
      {
        url: process.env.API_URL || 'http://localhost:5000',
        description: 'Development Server',
      },
    ],
    components: {
      schemas: {
        School: {
          type: 'object',
          required: ['name', 'address', 'latitude', 'longitude'],
          properties: {
            id: {
              type: 'integer',
              description: 'School ID',
            },
            name: {
              type: 'string',
              description: 'School name',
            },
            address: {
              type: 'string',
              description: 'School address',
            },
            latitude: {
              type: 'number',
              description: 'School latitude coordinate',
            },
            longitude: {
              type: 'number',
              description: 'School longitude coordinate',
            },
            distance: {
              type: 'number',
              description: 'Distance from user location in kilometers',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Creation timestamp',
            },
          },
        },
        Error: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
            },
            message: {
              type: 'string',
            },
          },
        },
      },
    },
    paths: {
      '/addSchool': {
        post: {
          summary: 'Add a new school',
          tags: ['Schools'],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['name', 'address', 'latitude', 'longitude'],
                  properties: {
                    name: { type: 'string', example: 'ABC International School' },
                    address: { type: 'string', example: '123 Main Street, Bangalore' },
                    latitude: { type: 'number', example: 12.9716 },
                    longitude: { type: 'number', example: 77.5946 },
                  },
                },
              },
            },
          },
          responses: {
            '201': {
              description: 'School added successfully',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/School' },
                },
              },
            },
            '400': {
              description: 'Validation error',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/Error' },
                },
              },
            },
          },
        },
      },
      '/listSchools': {
        get: {
          summary: 'List schools with distance from user location',
          tags: ['Schools'],
          parameters: [
            {
              name: 'latitude',
              in: 'query',
              required: true,
              description: 'User latitude',
              schema: { type: 'number', example: 12.9716 },
            },
            {
              name: 'longitude',
              in: 'query',
              required: true,
              description: 'User longitude',
              schema: { type: 'number', example: 77.5946 },
            },
            {
              name: 'page',
              in: 'query',
              description: 'Page number (default: 1)',
              schema: { type: 'integer', example: 1 },
            },
            {
              name: 'limit',
              in: 'query',
              description: 'Items per page (default: 10, max: 100)',
              schema: { type: 'integer', example: 10 },
            },
            {
              name: 'search',
              in: 'query',
              description: 'Search by school name or address',
              schema: { type: 'string', example: 'ABC School' },
            },
          ],
          responses: {
            '200': {
              description: 'List of schools with distances',
            },
            '400': {
              description: 'Invalid parameters',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/Error' },
                },
              },
            },
          },
        },
      },
      '/schools/{id}': {
        get: {
          summary: 'Get school by ID',
          tags: ['Schools'],
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              description: 'School ID',
              schema: { type: 'integer' },
            },
          ],
          responses: {
            '200': {
              description: 'School details',
            },
            '404': {
              description: 'School not found',
            },
          },
        },
        delete: {
          summary: 'Delete a school',
          tags: ['Schools'],
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              description: 'School ID',
              schema: { type: 'integer' },
            },
          ],
          responses: {
            '200': {
              description: 'School deleted successfully',
            },
            '404': {
              description: 'School not found',
            },
          },
        },
      },
    },
  },
  apis: [],
}

const swaggerSpec = swaggerJsdoc(swaggerOptions)

// Routes
app.use('/api-docs', swaggerUiExpress.serve, swaggerUiExpress.setup(swaggerSpec))
app.use('/', schoolRoutes)

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date().toISOString() })
})

// 404 handler (must be after all other routes)
app.use(notFoundHandler)

// Global error handler (must be last)
app.use(globalErrorHandler)

export default app
