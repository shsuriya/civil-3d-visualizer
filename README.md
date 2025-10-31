# Civil Construction 3D Visualizer

A modern web application for visualizing civil construction projects in 3D using React Three Fiber and Express.js backend.

## 🏗️ Project Overview

This application allows users to:
- Input building parameters (land dimensions, floors, building type)
- Generate 3D visualizations of construction projects
- Switch between different materials and lighting conditions
- Save and manage project data
- View projects with interactive 3D controls

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation & Running

1. **Clone the repository**
   ```bash
   git clone https://github.com/shsuriya/civil-3d-visualizer.git
   cd civil-3d-visualizer
   ```

2. **Install all dependencies**
   ```bash
   npm run install-all
   ```

3. **Start development servers**
   ```bash
   npm run dev
   ```

This will start:
- Frontend (React + Vite) on http://localhost:5173
- Backend (Express) on http://localhost:5000

## 📋 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run install-all` | Install dependencies for root, client, and server |
| `npm run dev` | Run both client and server in development mode |
| `npm run dev:client` | Run only the frontend development server |
| `npm run dev:server` | Run only the backend development server |
| `npm run build` | Build the client for production |

## 🏗️ Architecture

```
civil-3d-visualizer/
├── client/          # React frontend with Three.js 3D visualization
├── server/          # Express.js REST API backend
├── docs/            # Documentation
└── package.json     # Root workspace configuration
```

## 🎯 Features

### Frontend
- **3D Visualization**: Interactive 3D building models using React Three Fiber
- **Material System**: Switch between different building materials and textures
- **Lighting Controls**: Day/night lighting toggle
- **Camera Controls**: Orbit controls for 3D navigation
- **Responsive UI**: Clean interface built with Tailwind CSS

### Backend
- **REST API**: Complete CRUD operations for projects and clients
- **In-Memory Storage**: Simple data storage (easily replaceable with database)
- **CORS Support**: Proper cross-origin resource sharing
- **Error Handling**: Comprehensive error middleware

## 📖 API Summary

### Projects
- `GET /api/projects` - List all projects
- `POST /api/projects` - Create new project
- `GET /api/projects/:id` - Get specific project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Clients
- `GET /api/clients` - List all clients
- `POST /api/clients` - Create new client

For detailed API documentation, see [docs/API.md](./docs/API.md)

## 📚 Documentation

- [Setup Guide](./docs/SETUP.md) - Detailed installation and configuration
- [API Reference](./docs/API.md) - Complete API documentation

## 🛠️ Technology Stack

### Frontend
- React 18
- React Three Fiber / Three.js
- React Router DOM
- Tailwind CSS
- Vite
- Axios

### Backend
- Express.js
- CORS
- Node.js (ES Modules)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feat/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feat/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.