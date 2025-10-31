import { Project } from '../models/Project.js'

/**
 * Project Controller
 * Handles all project-related business logic and data operations
 * Uses in-memory storage for simplicity (can be replaced with database later)
 */

// In-memory storage for projects
let projects = []
let nextProjectId = 1

/**
 * Get all projects
 */
export const getAllProjects = (req, res) => {
  try {
    res.status(200).json(projects)
  } catch (error) {
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to retrieve projects'
    })
  }
}

/**
 * Get project by ID
 */
export const getProjectById = (req, res) => {
  try {
    const { id } = req.params
    const project = projects.find(p => p.id === id)
    
    if (!project) {
      return res.status(404).json({
        error: 'Project not found',
        message: `No project exists with ID: ${id}`
      })
    }
    
    res.status(200).json(project)
  } catch (error) {
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to retrieve project'
    })
  }
}

/**
 * Create new project
 */
export const createProject = (req, res) => {
  try {
    const {
      name,
      landLength,
      landWidth,
      floors,
      buildingType,
      material
    } = req.body
    
    // Validation
    if (!name || !landLength || !landWidth || !floors || !buildingType) {
      return res.status(400).json({
        error: 'Missing required fields',
        message: 'Name, landLength, landWidth, floors, and buildingType are required'
      })
    }
    
    // Validate numeric fields
    if (landLength <= 0 || landWidth <= 0 || floors <= 0) {
      return res.status(400).json({
        error: 'Invalid dimensions',
        message: 'Length, width, and floors must be positive numbers'
      })
    }
    
    // Create new project using the Project model
    const projectData = {
      id: nextProjectId.toString(),
      name: name.trim(),
      landLength: Number(landLength),
      landWidth: Number(landWidth),
      floors: Number(floors),
      buildingType: buildingType.toLowerCase(),
      material: material || 'concrete',
      createdAt: new Date().toISOString()
    }
    
    const newProject = Project.create(projectData)
    projects.push(newProject)
    nextProjectId++
    
    console.log(`✓ Created project: ${newProject.name} (ID: ${newProject.id})`)
    
    res.status(201).json(newProject)
  } catch (error) {
    console.error('Error creating project:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to create project'
    })
  }
}

/**
 * Update existing project
 */
export const updateProject = (req, res) => {
  try {
    const { id } = req.params
    const projectIndex = projects.findIndex(p => p.id === id)
    
    if (projectIndex === -1) {
      return res.status(404).json({
        error: 'Project not found',
        message: `No project exists with ID: ${id}`
      })
    }
    
    const existingProject = projects[projectIndex]
    const allowedUpdates = [
      'name', 'landLength', 'landWidth', 'floors', 
      'buildingType', 'material'
    ]
    
    const updates = {}
    
    // Filter and validate updates
    for (const [key, value] of Object.entries(req.body)) {
      if (allowedUpdates.includes(key)) {
        if (['landLength', 'landWidth', 'floors'].includes(key)) {
          const numValue = Number(value)
          if (numValue <= 0) {
            return res.status(400).json({
              error: 'Invalid value',
              message: `${key} must be a positive number`
            })
          }
          updates[key] = numValue
        } else if (key === 'name' && typeof value === 'string') {
          updates[key] = value.trim()
        } else {
          updates[key] = value
        }
      }
    }
    
    // Update project
    const updatedProject = {
      ...existingProject,
      ...updates,
      updatedAt: new Date().toISOString()
    }
    
    projects[projectIndex] = updatedProject
    
    console.log(`✓ Updated project: ${updatedProject.name} (ID: ${id})`)
    
    res.status(200).json(updatedProject)
  } catch (error) {
    console.error('Error updating project:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to update project'
    })
  }
}

/**
 * Delete project
 */
export const deleteProject = (req, res) => {
  try {
    const { id } = req.params
    const projectIndex = projects.findIndex(p => p.id === id)
    
    if (projectIndex === -1) {
      return res.status(404).json({
        error: 'Project not found',
        message: `No project exists with ID: ${id}`
      })
    }
    
    const deletedProject = projects[projectIndex]
    projects.splice(projectIndex, 1)
    
    console.log(`✓ Deleted project: ${deletedProject.name} (ID: ${id})`)
    
    res.status(204).send()
  } catch (error) {
    console.error('Error deleting project:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to delete project'
    })
  }
}

/**
 * Get project statistics (bonus endpoint)
 */
export const getProjectStats = (req, res) => {
  try {
    const stats = {
      totalProjects: projects.length,
      buildingTypes: {},
      materials: {},
      averageFloors: 0,
      totalArea: 0
    }
    
    projects.forEach(project => {
      // Building types count
      stats.buildingTypes[project.buildingType] = 
        (stats.buildingTypes[project.buildingType] || 0) + 1
      
      // Materials count
      stats.materials[project.material] = 
        (stats.materials[project.material] || 0) + 1
      
      // Calculate averages
      stats.averageFloors += project.floors
      stats.totalArea += project.landLength * project.landWidth
    })
    
    if (projects.length > 0) {
      stats.averageFloors = Math.round(stats.averageFloors / projects.length * 10) / 10
    }
    
    res.status(200).json(stats)
  } catch (error) {
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to calculate project statistics'
    })
  }
}