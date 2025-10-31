/**
 * Building Generator Utility
 * Generates 3D building geometry parameters based on input specifications
 * Returns structured data for Three.js mesh creation
 */

/**
 * Generate building structure from parameters
 * @param {Object} params - Building parameters
 * @param {number} params.landLength - Building length in meters
 * @param {number} params.landWidth - Building width in meters  
 * @param {number} params.floors - Number of floors
 * @param {string} params.buildingType - Type of building (residential, commercial, etc.)
 * @returns {Object} Building structure with floor data
 */
export const generateBuilding = (params) => {
  const { landLength, landWidth, floors, buildingType } = params
  
  // Floor height based on building type
  const floorHeights = {
    residential: 3.0,
    commercial: 3.5,
    industrial: 4.0,
    mixed: 3.2
  }
  
  const floorHeight = floorHeights[buildingType] || 3.0
  
  // Generate floor data
  const buildingFloors = []
  
  for (let i = 0; i < floors; i++) {
    // Slight taper for taller buildings (commercial/industrial style)
    const tapeFactor = buildingType === 'commercial' || buildingType === 'industrial' 
      ? Math.max(0.8, 1 - (i * 0.05)) 
      : 1
      
    const floorData = {
      level: i + 1,
      width: landLength * tapeFactor,
      height: floorHeight,
      depth: landWidth * tapeFactor,
      y: (i * floorHeight) + (floorHeight / 2), // Center Y position for the floor
      type: getFloorType(i, floors, buildingType)
    }
    
    buildingFloors.push(floorData)
  }
  
  return {
    floors: buildingFloors,
    totalHeight: floors * floorHeight,
    footprint: {
      length: landLength,
      width: landWidth,
      area: landLength * landWidth
    },
    buildingType,
    metadata: {
      totalFloorArea: landLength * landWidth * floors,
      volume: landLength * landWidth * (floors * floorHeight)
    }
  }
}

/**
 * Determine floor type based on building type and floor level
 * @param {number} floorIndex - Zero-based floor index
 * @param {number} totalFloors - Total number of floors
 * @param {string} buildingType - Type of building
 * @returns {string} Floor type designation
 */
const getFloorType = (floorIndex, totalFloors, buildingType) => {
  switch (buildingType) {
    case 'residential':
      if (floorIndex === 0) return 'ground-residential'
      return 'residential'
      
    case 'commercial':
      if (floorIndex === 0) return 'retail'
      if (floorIndex === totalFloors - 1) return 'penthouse'
      return 'office'
      
    case 'industrial':
      if (floorIndex === 0) return 'production'
      return 'storage'
      
    case 'mixed':
      if (floorIndex === 0) return 'retail'
      if (floorIndex < totalFloors / 2) return 'office'
      return 'residential'
      
    default:
      return 'general'
  }
}

/**
 * Generate building color scheme based on material and building type
 * @param {string} material - Construction material
 * @param {string} buildingType - Type of building
 * @returns {Object} Color scheme object
 */
export const getBuildingColorScheme = (material, buildingType) => {
  const schemes = {
    concrete: {
      primary: '#8B8680',
      secondary: '#A0A0A0',
      accent: '#707070'
    },
    steel: {
      primary: '#4A5568',
      secondary: '#5A6B7D',
      accent: '#2D3748'
    },
    wood: {
      primary: '#8B4513',
      secondary: '#A0522D',
      accent: '#654321'
    },
    brick: {
      primary: '#B22222',
      secondary: '#CD5C5C',
      accent: '#8B0000'
    }
  }
  
  return schemes[material] || schemes.concrete
}

/**
 * Calculate structural requirements based on building parameters
 * @param {Object} params - Building parameters
 * @returns {Object} Structural analysis data
 */
export const calculateStructuralRequirements = (params) => {
  const { landLength, landWidth, floors, buildingType } = params
  
  // Load factors based on building type
  const loadFactors = {
    residential: 2.0,  // kN/m²
    commercial: 3.0,
    industrial: 5.0,
    mixed: 2.5
  }
  
  const loadFactor = loadFactors[buildingType] || 2.0
  const floorArea = landLength * landWidth
  const totalLoad = floorArea * floors * loadFactor
  
  // Foundation requirements (simplified)
  const foundationDepth = Math.max(1.5, floors * 0.3) // meters
  const foundationArea = floorArea * 1.2 // 20% larger than building footprint
  
  return {
    totalLoad,
    loadPerSquareMeter: loadFactor,
    foundation: {
      depth: foundationDepth,
      area: foundationArea,
      volume: foundationArea * foundationDepth
    },
    recommendedMaterials: getRecommendedMaterials(floors, buildingType, totalLoad),
    seismicConsiderations: floors > 3 ? 'Required' : 'Standard'
  }
}

/**
 * Get recommended materials based on building characteristics
 * @param {number} floors - Number of floors
 * @param {string} buildingType - Type of building
 * @param {number} totalLoad - Total structural load
 * @returns {Array} Recommended materials
 */
const getRecommendedMaterials = (floors, buildingType, totalLoad) => {
  const recommendations = []
  
  if (floors <= 3) {
    recommendations.push('wood', 'brick', 'concrete')
  } else if (floors <= 8) {
    recommendations.push('concrete', 'steel')
  } else {
    recommendations.push('steel', 'reinforced-concrete')
  }
  
  if (buildingType === 'industrial') {
    recommendations.unshift('steel')
  }
  
  return recommendations
}

/**
 * Generate construction timeline estimate
 * @param {Object} params - Building parameters
 * @param {string} material - Construction material
 * @returns {Object} Timeline estimation
 */
export const estimateConstructionTimeline = (params, material) => {
  const { landLength, landWidth, floors, buildingType } = params
  
  // Base construction time per floor (in weeks)
  const baseTimePerFloor = {
    wood: 2,
    brick: 3,
    concrete: 4,
    steel: 3
  }
  
  // Complexity multipliers
  const complexityMultipliers = {
    residential: 1.0,
    commercial: 1.3,
    industrial: 1.5,
    mixed: 1.4
  }
  
  const baseTime = baseTimePerFloor[material] || 3
  const complexityMultiplier = complexityMultipliers[buildingType] || 1.0
  const sizeMultiplier = Math.max(0.8, Math.min(2.0, (landLength * landWidth) / 500))
  
  const foundationTime = 4 // weeks
  const finishingTime = floors * 1.5 // weeks
  
  const totalConstructionTime = Math.ceil(
    foundationTime + 
    (floors * baseTime * complexityMultiplier * sizeMultiplier) + 
    finishingTime
  )
  
  return {
    totalWeeks: totalConstructionTime,
    totalMonths: Math.ceil(totalConstructionTime / 4.33),
    phases: {
      foundation: foundationTime,
      structure: floors * baseTime * complexityMultiplier * sizeMultiplier,
      finishing: finishingTime
    },
    materialImpact: material,
    complexityFactor: complexityMultiplier
  }
}