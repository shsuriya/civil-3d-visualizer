import React, { useState } from 'react'

/**
 * FloorPlanInput component
 * Provides a form interface for inputting building parameters
 * Includes validation and real-time parameter updates
 */
const FloorPlanInput = ({ initialParams, onParamsChange }) => {
  const [params, setParams] = useState(initialParams)

  /**
   * Handle input changes and validate values
   */
  const handleInputChange = (field, value) => {
    // Convert numeric fields to numbers and validate
    let processedValue = value
    if (['landLength', 'landWidth', 'floors'].includes(field)) {
      processedValue = Math.max(1, parseInt(value) || 1)
    }

    const updatedParams = {
      ...params,
      [field]: processedValue
    }

    setParams(updatedParams)
    onParamsChange(updatedParams)
  }

  /**
   * Reset to default values
   */
  const handleReset = () => {
    const defaultParams = {
      landLength: 30,
      landWidth: 20,
      floors: 3,
      buildingType: 'residential',
      name: 'My Building'
    }
    setParams(defaultParams)
    onParamsChange(defaultParams)
  }

  return (
    <div className="card">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Building Parameters</h2>
      
      <div className="space-y-4">
        {/* Project Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Project Name
          </label>
          <input
            type="text"
            value={params.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            className="input-field"
            placeholder="Enter project name"
          />
        </div>

        {/* Land Dimensions */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Length (m)
            </label>
            <input
              type="number"
              min="1"
              max="200"
              value={params.landLength}
              onChange={(e) => handleInputChange('landLength', e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Width (m)
            </label>
            <input
              type="number"
              min="1"
              max="200"
              value={params.landWidth}
              onChange={(e) => handleInputChange('landWidth', e.target.value)}
              className="input-field"
            />
          </div>
        </div>

        {/* Number of Floors */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Number of Floors
          </label>
          <input
            type="number"
            min="1"
            max="50"
            value={params.floors}
            onChange={(e) => handleInputChange('floors', e.target.value)}
            className="input-field"
          />
          <p className="text-xs text-gray-500 mt-1">
            Each floor is 3 meters high
          </p>
        </div>

        {/* Building Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Building Type
          </label>
          <select
            value={params.buildingType}
            onChange={(e) => handleInputChange('buildingType', e.target.value)}
            className="input-field"
          >
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
            <option value="industrial">Industrial</option>
            <option value="mixed">Mixed Use</option>
          </select>
        </div>

        {/* Building Info Display */}
        <div className="bg-gray-50 p-3 rounded-md text-sm">
          <div className="text-gray-700 space-y-1">
            <div className="flex justify-between">
              <span>Total Area:</span>
              <span className="font-medium">
                {(params.landLength * params.landWidth).toLocaleString()} m²
              </span>
            </div>
            <div className="flex justify-between">
              <span>Total Height:</span>
              <span className="font-medium">{params.floors * 3} m</span>
            </div>
            <div className="flex justify-between">
              <span>Floor Area:</span>
              <span className="font-medium">
                {(params.landLength * params.landWidth * params.floors).toLocaleString()} m²
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2 pt-2">
          <button
            onClick={handleReset}
            className="btn-secondary flex-1 text-sm"
          >
            Reset
          </button>
          <button
            onClick={() => {
              // Generate random parameters for quick testing
              const randomParams = {
                name: `Building ${Math.floor(Math.random() * 1000)}`,
                landLength: Math.floor(Math.random() * 50) + 20,
                landWidth: Math.floor(Math.random() * 30) + 15,
                floors: Math.floor(Math.random() * 8) + 2,
                buildingType: ['residential', 'commercial', 'industrial'][
                  Math.floor(Math.random() * 3)
                ]
              }
              setParams(randomParams)
              onParamsChange(randomParams)
            }}
            className="btn-primary flex-1 text-sm"
          >
            Random
          </button>
        </div>
      </div>
    </div>
  )
}

export default FloorPlanInput