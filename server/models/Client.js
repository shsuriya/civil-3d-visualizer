/**
 * Client Model
 * Defines the structure and validation for client entities
 */

export class Client {
  /**
   * Create a new client instance
   * @param {Object} data - Client data
   * @returns {Client} New client instance
   */
  static create(data) {
    return new Client(data)
  }

  constructor({
    id,
    name,
    email,
    phone = null,
    address = null,
    createdAt = new Date().toISOString(),
    updatedAt = null
  }) {
    this.id = id
    this.name = name
    this.email = email
    this.phone = phone
    this.address = address
    this.createdAt = createdAt
    this.updatedAt = updatedAt
  }

  /**
   * Get client display name
   * @returns {string} Formatted display name
   */
  get displayName() {
    return this.name
  }

  /**
   * Get client contact info
   * @returns {Object} Contact information
   */
  get contactInfo() {
    return {
      email: this.email,
      phone: this.phone,
      address: this.address
    }
  }

  /**
   * Check if client has complete contact information
   * @returns {boolean} True if phone and address are provided
   */
  get hasCompleteContact() {
    return !!(this.phone && this.address)
  }

  /**
   * Get client summary
   * @returns {Object} Client summary
   */
  getSummary() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      phone: this.phone,
      address: this.address,
      hasCompleteContact: this.hasCompleteContact,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    }
  }

  /**
   * Validate client data
   * @param {Object} data - Data to validate
   * @returns {Object} Validation result with isValid and errors
   */
  static validate(data) {
    const errors = []
    
    // Required fields
    if (!data.name || typeof data.name !== 'string' || data.name.trim().length === 0) {
      errors.push('Name is required and must be a non-empty string')
    }
    
    if (!data.email || typeof data.email !== 'string' || data.email.trim().length === 0) {
      errors.push('Email is required')
    }
    
    // Email format validation
    if (data.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(data.email)) {
        errors.push('Email must be a valid email address')
      }
    }
    
    // Name length validation
    if (data.name && data.name.trim().length > 100) {
      errors.push('Name cannot exceed 100 characters')
    }
    
    // Email length validation
    if (data.email && data.email.length > 255) {
      errors.push('Email cannot exceed 255 characters')
    }
    
    // Phone validation (if provided)
    if (data.phone && typeof data.phone !== 'string') {
      errors.push('Phone must be a string')
    }
    
    if (data.phone && data.phone.length > 20) {
      errors.push('Phone number cannot exceed 20 characters')
    }
    
    // Address validation (if provided)
    if (data.address && typeof data.address !== 'string') {
      errors.push('Address must be a string')
    }
    
    if (data.address && data.address.length > 500) {
      errors.push('Address cannot exceed 500 characters')
    }
    
    return {
      isValid: errors.length === 0,
      errors
    }
  }

  /**
   * Validate email format
   * @param {string} email - Email to validate
   * @returns {boolean} True if email format is valid
   */
  static isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  /**
   * Format phone number (basic formatting)
   * @param {string} phone - Phone number to format
   * @returns {string} Formatted phone number
   */
  static formatPhone(phone) {
    if (!phone) return null
    
    // Remove all non-numeric characters
    const cleaned = phone.replace(/\D/g, '')
    
    // Format US phone numbers
    if (cleaned.length === 10) {
      return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`
    }
    
    // Return original if not standard format
    return phone
  }

  /**
   * Update client information
   * @param {Object} updates - Fields to update
   */
  update(updates) {
    const allowedFields = ['name', 'email', 'phone', 'address']
    
    for (const [key, value] of Object.entries(updates)) {
      if (allowedFields.includes(key)) {
        this[key] = value
      }
    }
    
    this.updatedAt = new Date().toISOString()
  }

  /**
   * Convert to JSON
   * @returns {Object} JSON representation of the client
   */
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      phone: this.phone,
      address: this.address,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    }
  }
}