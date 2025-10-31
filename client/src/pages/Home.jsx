import React from 'react'

/**
 * Home page component - Landing page with hero section
 * Provides overview of the Civil 3D Visualizer application
 */
const Home = () => {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          Civil Construction
          <span className="text-primary-600"> 3D Visualizer</span>
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
          Design, visualize, and manage your civil construction projects with our 
          powerful 3D visualization tool. Create detailed building models, experiment 
          with materials, and save your projects for future reference.
        </p>
        
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <a
            href="/visualizer"
            className="btn-primary"
          >
            Start Visualizing
          </a>
          <a 
            href="/projects" 
            className="btn-secondary"
          >
            View Projects
          </a>
        </div>
      </div>

      {/* Features Section */}
      <div className="mt-24">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Key Features
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="card text-center">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">3D Modeling</h3>
            <p className="text-gray-600">
              Create detailed 3D building models with customizable dimensions, 
              floors, and building types.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="card text-center">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Material System</h3>
            <p className="text-gray-600">
              Switch between different construction materials like concrete, 
              steel, wood, and brick with realistic textures.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="card text-center">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Project Management</h3>
            <p className="text-gray-600">
              Save, organize, and manage your construction projects with 
              full CRUD operations and project history.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="mt-24 text-center">
        <div className="card max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Start Building?
          </h2>
          <p className="text-gray-600 mb-6">
            Jump into the 3D visualizer and start creating your first construction project today.
          </p>
          <a
            href="/visualizer"
            className="btn-primary inline-flex items-center"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Launch Visualizer
          </a>
        </div>
      </div>
    </div>
  )
}

export default Home