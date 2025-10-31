import React, { useState } from 'react'
import FloorPlanInput from '../components/FloorPlanInput'
import ThreeScene from '../components/ThreeScene'
import ControlPanel from '../components/ControlPanel'

/**
 * Main Visualizer page component
 * Combines floor plan input, 3D scene, and control panel
 * Manages building parameters and 3D visualization state
 */
const Visualizer = () => {
  // Building parameters state
  const [buildingParams, setBuildingParams] = useState({
    landLength: 30,
    landWidth: 20,
    floors: 3,
    buildingType: 'residential',
    name: 'My Building'
  })

  // 3D scene state
  const [sceneSettings, setSceneSettings] = useState({
    material: 'concrete',
    isDayTime: true,
    showGrid: true
  })

  /**
   * Handle building parameter updates from the input form
   */
  const handleBuildingUpdate = (newParams) => {
    setBuildingParams(prev => ({
      ...prev,
      ...newParams
    }))
  }

  /**
   * Handle scene setting updates from the control panel
   */
  const handleSceneUpdate = (newSettings) => {
    setSceneSettings(prev => ({
      ...prev,
      ...newSettings
    }))
  }

  /**
   * Save the current project to the backend
   */
  const handleSaveProject = async () => {
    try {
      const projectData = {
        ...buildingParams,
        material: sceneSettings.material
      }

      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(projectData)
      })

      if (response.ok) {
        const savedProject = await response.json()
        alert(`Project "${savedProject.name}" saved successfully!`)
      } else {
        throw new Error('Failed to save project')
      }
    } catch (error) {
      console.error('Error saving project:', error)
      alert('Error saving project. Please try again.')
    }
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">3D Construction Visualizer</h1>
        <p className="mt-2 text-gray-600">
          Design your building by entering parameters below, then visualize it in 3D
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Panel - Building Input */}
        <div className="lg:col-span-1">
          <FloorPlanInput 
            initialParams={buildingParams}
            onParamsChange={handleBuildingUpdate}
          />
        </div>

        {/* Center - 3D Scene */}
        <div className="lg:col-span-2">
          <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">3D Visualization</h2>
            <div className="h-96 bg-gray-100 rounded-lg overflow-hidden">
              <ThreeScene 
                buildingParams={buildingParams}
                sceneSettings={sceneSettings}
              />
            </div>
          </div>
        </div>

        {/* Right Panel - Controls */}
        <div className="lg:col-span-1">
          <ControlPanel 
            sceneSettings={sceneSettings}
            onSettingsChange={handleSceneUpdate}
            onSaveProject={handleSaveProject}
          />
        </div>
      </div>

      {/* Building Info Display */}
      <div className="mt-8">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Current Building Specifications</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">Dimensions:</span>
              <p className="text-gray-600">{buildingParams.landLength}m × {buildingParams.landWidth}m</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Floors:</span>
              <p className="text-gray-600">{buildingParams.floors}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Type:</span>
              <p className="text-gray-600 capitalize">{buildingParams.buildingType}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Material:</span>
              <p className="text-gray-600 capitalize">{sceneSettings.material}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Visualizer