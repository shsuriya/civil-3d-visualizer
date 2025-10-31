# API Documentation

Base URL: `http://localhost:5000/api`

## Projects API

### GET /api/projects
Get all projects.

**Response:**
```json
[
  {
    "id": "1",
    "name": "Office Building A",
    "landLength": 50,
    "landWidth": 30,
    "floors": 5,
    "buildingType": "commercial",
    "material": "concrete",
    "createdAt": "2024-01-15T10:30:00Z"
  }
]
```

### GET /api/projects/:id
Get a specific project by ID.

**Parameters:**
- `id` (string): Project ID

**Response:**
```json
{
  "id": "1",
  "name": "Office Building A",
  "landLength": 50,
  "landWidth": 30,
  "floors": 5,
  "buildingType": "commercial",
  "material": "concrete",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

**Error Response (404):**
```json
{
  "error": "Project not found"
}
```

### POST /api/projects
Create a new project.

**Request Body:**
```json
{
  "name": "New Office Building",
  "landLength": 40,
  "landWidth": 25,
  "floors": 3,
  "buildingType": "commercial",
  "material": "steel"
}
```

**Response (201):**
```json
{
  "id": "2",
  "name": "New Office Building",
  "landLength": 40,
  "landWidth": 25,
  "floors": 3,
  "buildingType": "commercial",
  "material": "steel",
  "createdAt": "2024-01-15T11:00:00Z"
}
```

### PUT /api/projects/:id
Update an existing project.

**Parameters:**
- `id` (string): Project ID

**Request Body:**
```json
{
  "name": "Updated Building Name",
  "floors": 4,
  "material": "concrete"
}
```

**Response:**
```json
{
  "id": "1",
  "name": "Updated Building Name",
  "landLength": 50,
  "landWidth": 30,
  "floors": 4,
  "buildingType": "commercial",
  "material": "concrete",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T12:00:00Z"
}
```

### DELETE /api/projects/:id
Delete a project.

**Parameters:**
- `id` (string): Project ID

**Response (204):**
No content

**Error Response (404):**
```json
{
  "error": "Project not found"
}
```

## Clients API

### GET /api/clients
Get all clients.

**Response:**
```json
[
  {
    "id": "1",
    "name": "ABC Construction Co.",
    "email": "contact@abcconstruction.com",
    "phone": "+1-555-0123",
    "address": "123 Main St, City, State 12345",
    "createdAt": "2024-01-10T09:00:00Z"
  }
]
```

### POST /api/clients
Create a new client.

**Request Body:**
```json
{
  "name": "XYZ Developers",
  "email": "info@xyzdevelopers.com",
  "phone": "+1-555-0456",
  "address": "456 Oak Ave, City, State 67890"
}
```

**Response (201):**
```json
{
  "id": "2",
  "name": "XYZ Developers",
  "email": "info@xyzdevelopers.com",
  "phone": "+1-555-0456",
  "address": "456 Oak Ave, City, State 67890",
  "createdAt": "2024-01-15T14:30:00Z"
}
```

## Error Responses

### 400 Bad Request
```json
{
  "error": "Invalid request data",
  "details": "Missing required field: name"
}
```

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error",
  "message": "Something went wrong"
}
```

## Data Models

### Project
```typescript
interface Project {
  id: string;
  name: string;
  landLength: number;    // in meters
  landWidth: number;     // in meters
  floors: number;        // number of floors
  buildingType: string;  // 'residential' | 'commercial' | 'industrial'
  material: string;      // 'concrete' | 'steel' | 'wood' | 'brick'
  createdAt: string;     // ISO 8601 timestamp
  updatedAt?: string;    // ISO 8601 timestamp
}
```

### Client
```typescript
interface Client {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  createdAt: string;     // ISO 8601 timestamp
}
```

## Example Usage

### Creating a Project with JavaScript
```javascript
const createProject = async (projectData) => {
  try {
    const response = await fetch('/api/projects', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(projectData),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const project = await response.json();
    console.log('Created project:', project);
    return project;
  } catch (error) {
    console.error('Error creating project:', error);
  }
};

// Usage
createProject({
  name: "Residential Complex",
  landLength: 60,
  landWidth: 40,
  floors: 2,
  buildingType: "residential",
  material: "brick"
});
```

### Fetching Projects with Axios
```javascript
import axios from 'axios';

const fetchProjects = async () => {
  try {
    const response = await axios.get('/api/projects');
    return response.data;
  } catch (error) {
    console.error('Error fetching projects:', error);
    throw error;
  }
};
```