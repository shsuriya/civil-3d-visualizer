import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import projectRoutes from './routes/projects.js'
import clientRoutes from './routes/clients.js'
import errorHandler from './middleware/errorHandler.js'

// Load environment variables
dotenv.config()

/**
 * Express server for Civil 3D Visualizer application
 * Provides REST API endpoints for managing projects and clients
 */

const app = express()
const PORT = process.env.PORT || 5000

// Middleware configuration
app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true
}))

app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`)
  next()
})

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    version: '1.0.0'
  })
})

// API routes
app.use('/api/projects', projectRoutes)
app.use('/api/clients', clientRoutes)

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Civil 3D Visualizer API',
    version: '1.0.0',
    endpoints: [
      '/api/projects',
      '/api/clients',
      '/health'
    ],
    documentation: '/api/docs'
  })
})

// 404 handler for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route not found',
    message: `The requested route ${req.originalUrl} does not exist`,
    availableRoutes: [
      'GET /',
      'GET /health',
      'GET /api/projects',
      'POST /api/projects',
      'GET /api/projects/:id',
      'PUT /api/projects/:id',
      'DELETE /api/projects/:id',
      'GET /api/clients',
      'POST /api/clients'
    ]
  })
})

// Error handling middleware (must be last)
app.use(errorHandler)

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Civil 3D Visualizer API server is running on port ${PORT}`)
  console.log(`📖 API Documentation available at http://localhost:${PORT}`)
  console.log(`🔗 Health check: http://localhost:${PORT}/health`)
  console.log(`🏗️  Projects API: http://localhost:${PORT}/api/projects`)
  console.log(`👥 Clients API: http://localhost:${PORT}/api/clients`)
})

// Graceful shutdown handling
process.on('SIGTERM', () => {
  console.log('SIGTERM received. Shutting down gracefully...')
  process.exit(0)
})

process.on('SIGINT', () => {
  console.log('SIGINT received. Shutting down gracefully...')
  process.exit(0)
})

export default app