import express from 'express'
import * as clientController from '../controllers/clientController.js'

/**
 * Client routes
 * Handles all client-related API endpoints
 */
const router = express.Router()

// GET /api/clients - Get all clients
router.get('/', clientController.getAllClients)

// POST /api/clients - Create new client
router.post('/', clientController.createClient)

// Note: Additional routes can be added here as needed
// GET /api/clients/:id - Get specific client by ID
// PUT /api/clients/:id - Update existing client
// DELETE /api/clients/:id - Delete client

export default router