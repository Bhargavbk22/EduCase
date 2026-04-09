import app from './app.js'
import { initializeDatabase } from './config/database.js'
import dotenv from 'dotenv'

dotenv.config()

const PORT = process.env.PORT || 5000

/**
 * Start the server
 */
async function startServer() {
  try {
    // Initialize database
    await initializeDatabase()

    app.listen(PORT, () => {
      console.log(`
╔════════════════════════════════════════════════════════╗
║                                                        ║
║  🎓 School Management System API                      ║
║  ✓ Server running on port ${PORT}                       ║
║  ✓ Environment: ${process.env.NODE_ENV || 'development'}                    ║
║  ✓ Database: ${process.env.DB_NAME || 'edu_case_schools'}                   ║
║                                                        ║
║  📚 API Documentation:                                 ║
║  ➜ http://localhost:${PORT}/api-docs                    ║
║                                                        ║
║  🏥 Health Check:                                      ║
║  ➜ http://localhost:${PORT}/health                      ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
      `)
    })
  } catch (error) {
    console.error('✗ Failed to start server:', error.message)
    process.exit(1)
  }
}

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully')
  process.exit(0)
})

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully')
  process.exit(0)
})

startServer()
