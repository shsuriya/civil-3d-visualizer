import React from 'react'

/**
 * ControlPanel component
 * Provides controls for material selection, lighting, and project saving
 */
const ControlPanel = ({ sceneSettings, onSettingsChange, onSaveProject }) => {
  const { material, isDayTime, showGrid } = sceneSettings

  /**
   * Handle material selection change
   */
  const handleMaterialChange = (newMaterial) => {
    onSettingsChange({ material: newMaterial })
  }

  /**
   * Handle day/night toggle
   */
  const handleDayNightToggle = () => {
    onSettingsChange({ isDayTime: !isDayTime })
  }

  /**
   * Handle grid visibility toggle
   */
  const handleGridToggle = () => {
    onSettingsChange({ showGrid: !showGrid })
  }

  /**
   * Material options with descriptions
   */
  const materials = [
    { 
      value: 'concrete', 
      label: 'Concrete', 
      description: 'Durable, cost-effective',
      color: 'bg-gray-400'
    },
    { 
      value: 'steel', 
      label: 'Steel Frame', 
      description: 'Strong, modern design',
      color: 'bg-gray-600'
    },
    { 
      value: 'wood', 
      label: 'Wood', 
      description: 'Eco-friendly, warm',
      color: 'bg-yellow-700'
    },
    { 
      value: 'brick', 
      label: 'Brick', 
      description: 'Classic, insulated',
      color: 'bg-red-600'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Material Selection */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Material Selection</h3>
        <div className="space-y-3">
          {materials.map((mat) => (
            <div
              key={mat.value}
              className={`
                p-3 rounded-lg border-2 cursor-pointer transition-all duration-200
                ${material === mat.value 
                  ? 'border-primary-500 bg-primary-50' 
                  : 'border-gray-200 hover:border-gray-300'
                }
              `}
              onClick={() => handleMaterialChange(mat.value)}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-4 h-4 rounded-full ${mat.color}`}></div>
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{mat.label}</div>
                  <div className="text-sm text-gray-600">{mat.description}</div>
                </div>
                {material === mat.value && (
                  <div className="text-primary-600">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scene Controls */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Scene Controls</h3>
        <div className="space-y-4">
          {/* Day/Night Toggle */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`text-2xl ${isDayTime ? '☀️' : '🌙'}`}>
                {isDayTime ? '☀️' : '🌙'}
              </div>
              <div>
                <div className="font-medium text-gray-900">
                  {isDayTime ? 'Daytime' : 'Nighttime'}
                </div>
                <div className="text-sm text-gray-600">
                  {isDayTime ? 'Bright natural lighting' : 'Ambient evening lighting'}
                </div>
              </div>
            </div>
            <button
              onClick={handleDayNightToggle}
              className={`
                relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200
                ${isDayTime ? 'bg-primary-600' : 'bg-gray-400'}
              `}
            >
              <span
                className={`
                  inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200
                  ${isDayTime ? 'translate-x-6' : 'translate-x-1'}
                `}
              />
            </button>
          </div>

          {/* Grid Toggle */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">📐</div>
              <div>
                <div className="font-medium text-gray-900">Grid Helper</div>
                <div className="text-sm text-gray-600">Show reference grid</div>
              </div>
            </div>
            <button
              onClick={handleGridToggle}
              className={`
                relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200
                ${showGrid ? 'bg-primary-600' : 'bg-gray-400'}
              `}
            >
              <span
                className={`
                  inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200
                  ${showGrid ? 'translate-x-6' : 'translate-x-1'}
                `}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions</h3>
        <div className="space-y-3">
          {/* Save Project Button */}
          <button
            onClick={onSaveProject}
            className="btn-primary w-full flex items-center justify-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
            </svg>
            <span>Save Project</span>
          </button>

          {/* Export Options */}
          <button
            className="btn-secondary w-full flex items-center justify-center space-x-2"
            onClick={() => alert('Export feature coming soon!')}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
            </svg>
            <span>Export 3D Model</span>
          </button>

          {/* Reset View */}
          <button
            className="btn-secondary w-full flex items-center justify-center space-x-2"
            onClick={() => {
              // This would reset the camera position if we had access to the controls
              alert('Reset camera view')
            }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span>Reset View</span>
          </button>
        </div>
      </div>

      {/* Current Settings Display */}
      <div className="card bg-gray-50">
        <h4 className="font-medium text-gray-900 mb-2">Current Settings</h4>
        <div className="text-sm text-gray-600 space-y-1">
          <div className="flex justify-between">
            <span>Material:</span>
            <span className="font-medium capitalize">{material}</span>
          </div>
          <div className="flex justify-between">
            <span>Lighting:</span>
            <span className="font-medium">{isDayTime ? 'Day' : 'Night'}</span>
          </div>
          <div className="flex justify-between">
            <span>Grid:</span>
            <span className="font-medium">{showGrid ? 'Visible' : 'Hidden'}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ControlPanel