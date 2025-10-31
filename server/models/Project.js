/**
 * Project Model
 * Defines the structure and validation for project entities
 */

export class Project {
  /**
   * Create a new project instance
   * @param {Object} data - Project data
   * @returns {Project} New project instance
   */
  static create(data) {
    return new Project(data)
  }

  constructor({
    id,
    name,
    landLength,
    landWidth,
    floors,
    buildingType,
    material = 'concrete',
    createdAt = new Date().toISOString(),
    updatedAt = null
  }) {
    this.id = id
    this.name = name
    this.landLength = landLength
    this.landWidth = landWidth
    this.floors = floors
    this.buildingType = buildingType
    this.material = material
    this.createdAt = createdAt
    this.updatedAt = updatedAt
  }

  /**
   * Calculate project area
   * @returns {number} Total land area in square meters
   */
  get area() {
    return this.landLength * this.landWidth
  }

  /**
   * Calculate total floor area
   * @returns {number} Total floor area across all floors
   */
  get totalFloorArea() {
    return this.area * this.floors
  }

  /**
   * Calculate building height (assuming 3m per floor)
   * @returns {number} Total building height in meters
   */
  get height() {
    const floorHeights = {
      residential: 3.0,
      commercial: 3.5,
      industrial: 4.0,
      mixed: 3.2
    }
    return this.floors * (floorHeights[this.buildingType] || 3.0)
  }

  /**
   * Get project summary
   * @returns {Object} Project summary with calculated values
   */
  getSummary() {
    return {
      id: this.id,
      name: this.name,
      dimensions: `${this.landLength}m x ${this.landWidth}m`,
      floors: this.floors,
      buildingType: this.buildingType,
      material: this.material,
      area: this.area,
      totalFloorArea: this.totalFloorArea,
      height: this.height,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    }
  }

  /**
   * Validate project data
   * @param {Object} data - Data to validate
   * @returns {Object} Validation result with isValid and errors
   */
  static validate(data) {
    const errors = []
    
    // Required fields
    if (!data.name || typeof data.name !== 'string' || data.name.trim().length === 0) {
      errors.push('Name is required and must be a non-empty string')
    }
    
    if (!data.landLength || typeof data.landLength !== 'number' || data.landLength <= 0) {
      errors.push('Land length must be a positive number')
    }
    
    if (!data.landWidth || typeof data.landWidth !== 'number' || data.landWidth <= 0) {
      errors.push('Land width must be a positive number')
    }
    
    if (!data.floors || typeof data.floors !== 'number' || data.floors <= 0 || !Number.isInteger(data.floors)) {
      errors.push('Floors must be a positive integer')
    }
    
    if (!data.buildingType || typeof data.buildingType !== 'string') {
      errors.push('Building type is required')
    }
    
    // Valid building types
    const validBuildingTypes = ['residential', 'commercial', 'industrial', 'mixed']
    if (data.buildingType && !validBuildingTypes.includes(data.buildingType.toLowerCase())) {
      errors.push(`Building type must be one of: ${validBuildingTypes.join(', ')}`)
    }
    
    // Valid materials
    const validMaterials = ['concrete', 'steel', 'wood', 'brick']
    if (data.material && !validMaterials.includes(data.material.toLowerCase())) {
      errors.push(`Material must be one of: ${validMaterials.join(', ')}`)
    }
    
    // Reasonable limits
    if (data.landLength && data.landLength > 500) {
      errors.push('Land length cannot exceed 500 meters')
    }
    
    if (data.landWidth && data.landWidth > 500) {
      errors.push('Land width cannot exceed 500 meters')
    }
    
    if (data.floors && data.floors > 100) {
      errors.push('Number of floors cannot exceed 100')
    }
    
    return {
      isValid: errors.length === 0,
      errors
    }
  }

  /**
   * Convert to JSON
   * @returns {Object} JSON representation of the project
   */
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      landLength: this.landLength,
      landWidth: this.landWidth,
      floors: this.floors,
      buildingType: this.buildingType,
      material: this.material,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    }
  }
}