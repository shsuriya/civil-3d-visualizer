import { Client } from '../models/Client.js'

/**
 * Client Controller
 * Handles all client-related business logic and data operations
 * Uses in-memory storage for simplicity (can be replaced with database later)
 */

// In-memory storage for clients
let clients = []
let nextClientId = 1

/**
 * Get all clients
 */
export const getAllClients = (req, res) => {
  try {
    res.status(200).json(clients)
  } catch (error) {
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to retrieve clients'
    })
  }
}

/**
 * Create new client
 */
export const createClient = (req, res) => {
  try {
    const { name, email, phone, address } = req.body
    
    // Validation
    if (!name || !email) {
      return res.status(400).json({
        error: 'Missing required fields',
        message: 'Name and email are required'
      })
    }
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        error: 'Invalid email format',
        message: 'Please provide a valid email address'
      })
    }
    
    // Check for duplicate email
    const existingClient = clients.find(c => c.email.toLowerCase() === email.toLowerCase())
    if (existingClient) {
      return res.status(409).json({
        error: 'Duplicate email',
        message: 'A client with this email already exists'
      })
    }
    
    // Create new client using the Client model
    const clientData = {
      id: nextClientId.toString(),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      phone: phone?.trim() || null,
      address: address?.trim() || null,
      createdAt: new Date().toISOString()
    }
    
    const newClient = Client.create(clientData)
    clients.push(newClient)
    nextClientId++
    
    console.log(`✓ Created client: ${newClient.name} (${newClient.email})`)
    
    res.status(201).json(newClient)
  } catch (error) {
    console.error('Error creating client:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to create client'
    })
  }
}

/**
 * Get client by ID
 */
export const getClientById = (req, res) => {
  try {
    const { id } = req.params
    const client = clients.find(c => c.id === id)
    
    if (!client) {
      return res.status(404).json({
        error: 'Client not found',
        message: `No client exists with ID: ${id}`
      })
    }
    
    res.status(200).json(client)
  } catch (error) {
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to retrieve client'
    })
  }
}

/**
 * Update existing client
 */
export const updateClient = (req, res) => {
  try {
    const { id } = req.params
    const clientIndex = clients.findIndex(c => c.id === id)
    
    if (clientIndex === -1) {
      return res.status(404).json({
        error: 'Client not found',
        message: `No client exists with ID: ${id}`
      })
    }
    
    const existingClient = clients[clientIndex]
    const allowedUpdates = ['name', 'email', 'phone', 'address']
    
    const updates = {}
    
    // Filter and validate updates
    for (const [key, value] of Object.entries(req.body)) {
      if (allowedUpdates.includes(key)) {
        if (key === 'email') {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
          if (!emailRegex.test(value)) {
            return res.status(400).json({
              error: 'Invalid email format',
              message: 'Please provide a valid email address'
            })
          }
          
          // Check for duplicate email (excluding current client)
          const duplicateClient = clients.find(c => 
            c.id !== id && c.email.toLowerCase() === value.toLowerCase()
          )
          if (duplicateClient) {
            return res.status(409).json({
              error: 'Duplicate email',
              message: 'Another client with this email already exists'
            })
          }
          
          updates[key] = value.toLowerCase().trim()
        } else if (typeof value === 'string') {
          updates[key] = value.trim()
        } else {
          updates[key] = value
        }
      }
    }
    
    // Update client
    const updatedClient = {
      ...existingClient,
      ...updates,
      updatedAt: new Date().toISOString()
    }
    
    clients[clientIndex] = updatedClient
    
    console.log(`✓ Updated client: ${updatedClient.name} (ID: ${id})`)
    
    res.status(200).json(updatedClient)
  } catch (error) {
    console.error('Error updating client:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to update client'
    })
  }
}

/**
 * Delete client
 */
export const deleteClient = (req, res) => {
  try {
    const { id } = req.params
    const clientIndex = clients.findIndex(c => c.id === id)
    
    if (clientIndex === -1) {
      return res.status(404).json({
        error: 'Client not found',
        message: `No client exists with ID: ${id}`
      })
    }
    
    const deletedClient = clients[clientIndex]
    clients.splice(clientIndex, 1)
    
    console.log(`✓ Deleted client: ${deletedClient.name} (ID: ${id})`)
    
    res.status(204).send()
  } catch (error) {
    console.error('Error deleting client:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to delete client'
    })
  }
}