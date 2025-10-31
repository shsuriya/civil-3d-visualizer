import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, GridHelper } from '@react-three/drei'
import * as THREE from 'three'
import { generateBuilding } from '../utils/buildingGenerator'

/**
 * Building component - renders the 3D building model
 */
const Building = ({ buildingParams, material, isDayTime }) => {
  const meshRef = useRef()
  
  // Generate building geometry based on parameters
  const building = useMemo(() => {
    return generateBuilding(buildingParams)
  }, [buildingParams])

  // Material configuration based on selected material type
  const buildingMaterial = useMemo(() => {
    const materialConfigs = {
      concrete: { color: '#8B8680', roughness: 0.7, metalness: 0.1 },
      steel: { color: '#4A5568', roughness: 0.3, metalness: 0.8 },
      wood: { color: '#8B4513', roughness: 0.9, metalness: 0.0 },
      brick: { color: '#B22222', roughness: 0.8, metalness: 0.0 }
    }
    
    const config = materialConfigs[material] || materialConfigs.concrete
    return new THREE.MeshStandardMaterial(config)
  }, [material])

  // Subtle rotation animation
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.05
    }
  })

  return (
    <group ref={meshRef}>
      {building.floors.map((floor, index) => (
        <mesh
          key={index}
          position={[0, floor.y, 0]}
          material={buildingMaterial}
        >
          <boxGeometry args={[floor.width, floor.height, floor.depth]} />
        </mesh>
      ))}
    </group>
  )
}

/**
 * Scene lighting component
 */
const SceneLighting = ({ isDayTime }) => {
  return (
    <>
      {/* Ambient light */}
      <ambientLight intensity={isDayTime ? 0.6 : 0.2} />
      
      {/* Main directional light (sun) */}
      <directionalLight
        position={isDayTime ? [10, 10, 5] : [5, 8, 3]}
        intensity={isDayTime ? 1.0 : 0.3}
        color={isDayTime ? '#ffffff' : '#4169E1'}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      
      {/* Fill light */}
      <directionalLight
        position={[-5, 5, -5]}
        intensity={isDayTime ? 0.3 : 0.1}
        color={isDayTime ? '#87CEEB' : '#191970'}
      />

      {/* Ground plane for shadows */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.1, 0]}
        receiveShadow
      >
        <planeGeometry args={[200, 200]} />
        <shadowMaterial opacity={0.3} />
      </mesh>
    </>
  )
}

/**
 * ThreeScene component - Main 3D scene with React Three Fiber
 * Renders the building model with proper lighting and controls
 */
const ThreeScene = ({ buildingParams, sceneSettings }) => {
  const { material, isDayTime, showGrid } = sceneSettings

  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ 
          position: [30, 20, 30], 
          fov: 60,
          near: 0.1,
          far: 1000
        }}
        shadows
        className="bg-gradient-to-b from-sky-200 to-sky-100"
        style={{ 
          background: isDayTime 
            ? 'linear-gradient(to bottom, #87CEEB, #E0F6FF)' 
            : 'linear-gradient(to bottom, #191970, #000080)'
        }}
      >
        {/* Scene Lighting */}
        <SceneLighting isDayTime={isDayTime} />

        {/* Grid Helper */}
        {showGrid && (
          <GridHelper 
            args={[100, 20, '#888888', '#cccccc']} 
            position={[0, 0, 0]}
          />
        )}

        {/* Building Model */}
        <Building 
          buildingParams={buildingParams}
          material={material}
          isDayTime={isDayTime}
        />

        {/* Camera Controls */}
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={10}
          maxDistance={100}
          minPolarAngle={0}
          maxPolarAngle={Math.PI / 2}
          target={[0, buildingParams.floors * 1.5, 0]}
        />
      </Canvas>

      {/* 3D Scene Info Overlay */}
      <div className="absolute top-2 left-2 bg-black bg-opacity-50 text-white text-xs p-2 rounded">
        <div>Click & drag to orbit</div>
        <div>Scroll to zoom</div>
        <div>Right-click & drag to pan</div>
      </div>

      {/* Building Stats Overlay */}
      <div className="absolute bottom-2 right-2 bg-white bg-opacity-90 text-gray-800 text-xs p-2 rounded shadow">
        <div className="font-semibold">{buildingParams.name}</div>
        <div>{buildingParams.landLength}m × {buildingParams.landWidth}m</div>
        <div>{buildingParams.floors} floors ({buildingParams.floors * 3}m high)</div>
        <div className="capitalize">{material} construction</div>
      </div>
    </div>
  )
}

export default ThreeScene