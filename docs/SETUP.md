# Setup Guide

## Prerequisites

- **Node.js**: Version 18.0 or higher
- **npm**: Comes with Node.js (or use yarn if preferred)
- **Git**: For version control

## Installation Steps

### 1. Clone the Repository

```bash
git clone https://github.com/shsuriya/civil-3d-visualizer.git
cd civil-3d-visualizer
```

### 2. Install Dependencies

```bash
# Install all dependencies for root, client, and server
npm run install-all
```

This command will:
- Install root workspace dependencies
- Install client (React) dependencies
- Install server (Express) dependencies

### 3. Environment Configuration

#### Server Environment
1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Copy the example environment file:
   ```bash
   copy .env.example .env
   ```

3. Edit the `.env` file if needed (default port is 5000)

### 4. Development Servers

#### Start Both Servers (Recommended)
```bash
npm run dev
```

This will concurrently start:
- Frontend development server on `http://localhost:5173`
- Backend API server on `http://localhost:5000`

#### Start Individual Servers

**Frontend only:**
```bash
npm run dev:client
```

**Backend only:**
```bash
npm run dev:server
```

## Verification

### 1. Frontend Check
- Open `http://localhost:5173` in your browser
- You should see the Civil 3D Visualizer homepage
- Navigate to `/visualizer` to test the 3D interface

### 2. Backend Check
- The API should be running on `http://localhost:5000`
- Test with: `http://localhost:5000/api/projects`
- Should return an empty array: `[]`

### 3. Integration Check
- In the frontend visualizer page, create a building
- Click "Save Project" 
- Navigate to the Projects page
- Verify the project appears in the list

## Common Issues

### Port Conflicts
If ports 5173 or 5000 are in use:
- **Frontend**: Vite will automatically suggest an alternative port
- **Backend**: Change the PORT in `server/.env`

### Module Resolution Errors
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules client/node_modules server/node_modules
npm run install-all
```

### CORS Issues
If you encounter CORS errors:
- Ensure the backend is running on port 5000
- Check that the Vite proxy configuration is correct in `client/vite.config.js`

## Production Build

### Build Frontend
```bash
npm run build
```

### Production Deployment
1. Build the frontend
2. Serve the backend with a process manager like PM2
3. Configure reverse proxy (nginx/Apache) to serve the built frontend and proxy API calls

## Development Tips

- **Hot Reload**: Both frontend and backend support hot reloading
- **API Proxy**: In development, `/api/*` requests are automatically proxied to the backend
- **Console Logs**: Check browser console for frontend issues, terminal for backend issues
- **Network Tab**: Use browser dev tools to debug API calls

## File Structure Overview

```
civil-3d-visualizer/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Route components
│   │   └── utils/         # Utility functions
│   ├── public/           # Static assets
│   └── package.json
├── server/               # Express backend
│   ├── routes/          # API routes
│   ├── controllers/     # Route handlers
│   ├── models/          # Data models
│   └── middleware/      # Express middleware
├── docs/                # Documentation
└── package.json         # Root workspace config
```