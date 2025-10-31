import express from 'express'
import * as projectController from '../controllers/projectController.js'

/**
 * Project routes
 * Handles all project-related API endpoints
 */
const router = express.Router()

// GET /api/projects - Get all projects
router.get('/', projectController.getAllProjects)

// GET /api/projects/:id - Get specific project by ID
router.get('/:id', projectController.getProjectById)

// POST /api/projects - Create new project
router.post('/', projectController.createProject)

// PUT /api/projects/:id - Update existing project
router.put('/:id', projectController.updateProject)

// DELETE /api/projects/:id - Delete project
router.delete('/:id', projectController.deleteProject)

export default router