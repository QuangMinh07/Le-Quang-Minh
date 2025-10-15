# ExpressJS Backend Server with TypeScript

A complete CRUD backend service built with ExpressJS, TypeScript, and SQLite database for the Switcheo interview challenge.

## 🚀 Features

- **Full CRUD Operations**: Create, Read, Update, Delete resources
- **TypeScript**: Full type safety and modern JavaScript features
- **SQLite Database**: Lightweight, file-based database for persistence
- **Input Validation**: Request validation with express-validator
- **Error Handling**: Comprehensive error handling middleware
- **CORS Support**: Cross-origin resource sharing enabled
- **Security**: Helmet for security headers
- **Logging**: Morgan for request logging
- **Environment Configuration**: Configurable via environment variables

## 📁 Project Structure

```
src/problem5/
├── package.json           # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── env.example           # Environment variables template
├── README.md             # This file
├── src/
│   ├── app.ts            # Express app configuration
│   ├── server.ts         # Server entry point
│   ├── models/
│   │   └── Resource.ts   # Resource model and interfaces
│   ├── controllers/
│   │   └── resourceController.ts  # CRUD operations
│   ├── middleware/
│   │   ├── errorHandler.ts        # Error handling middleware
│   │   └── validation.ts          # Input validation
│   ├── routes/
│   │   └── resourceRoutes.ts      # API routes
│   └── database/
│       └── connection.ts          # Database connection
└── dist/                 # Compiled JavaScript (generated)
```

## 🛠️ Installation

```bash
# Navigate to problem5 directory
cd src/problem5

# Install dependencies
npm install

# Copy environment file
cp env.example .env

# Build TypeScript
npm run build

# Start development server
npm run dev

# Start production server
npm start
```

## 📦 Dependencies

### Production Dependencies
- **express**: Web framework
- **sqlite3**: SQLite database driver
- **cors**: Cross-origin resource sharing
- **helmet**: Security headers
- **express-validator**: Input validation
- **dotenv**: Environment variables
- **morgan**: HTTP request logger

### Development Dependencies
- **typescript**: TypeScript compiler
- **@types/***: TypeScript type definitions
- **ts-node**: TypeScript execution
- **nodemon**: Hot reload for development
- **jest**: Testing framework
- **eslint**: Code linting

## 🔧 Configuration

### Environment Variables (.env)
```env
PORT=3000
NODE_ENV=development
DATABASE_PATH=./database.sqlite
CORS_ORIGIN=http://localhost:3000
```

### TypeScript Configuration (tsconfig.json)
- **Target**: ES2020
- **Module**: CommonJS
- **Strict mode**: Enabled
- **Source maps**: Enabled
- **Declarations**: Enabled

## 🗄️ Database Schema

### Resources Table
```sql
CREATE TABLE resources (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT,
  category TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Indexes
- `idx_resources_category` - Category index
- `idx_resources_status` - Status index
- `idx_resources_created_at` - Created date index

## 📡 API Endpoints

### Base URL: `http://localhost:3000/api`

| Method | Endpoint | Description | Body |
|--------|----------|-------------|------|
| POST | `/resources` | Create a new resource | `{ name, description, category }` |
| GET | `/resources` | List all resources | Query: `?page=1&limit=10&category=tech&status=active&search=term` |
| GET | `/resources/:id` | Get resource by ID | - |
| PUT | `/resources/:id` | Update resource | `{ name?, description?, category?, status? }` |
| DELETE | `/resources/:id` | Delete resource | - |

## 🚀 Running the Application

### Development Mode
```bash
npm run dev
```
- Starts server with hot reload
- Watches for file changes
- Auto-restarts on code changes
- Uses ts-node for direct TypeScript execution

### Production Mode
```bash
npm run build
npm start
```
- Compiles TypeScript to JavaScript
- Starts optimized production server
- Uses compiled JavaScript from dist/ folder

### Testing the API
```bash
# Test health endpoint
curl http://localhost:3000/health

# Test create resource
curl -X POST http://localhost:3000/api/resources \
  -H "Content-Type: application/json" \
  -d '{"name": "Test Resource", "description": "Test Description", "category": "test"}'

# Test list resources
curl http://localhost:3000/api/resources

# Test get resource by ID
curl http://localhost:3000/api/resources/1

# Test update resource
curl -X PUT http://localhost:3000/api/resources/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "Updated Resource", "status": "inactive"}'

# Test delete resource
curl -X DELETE http://localhost:3000/api/resources/1
```

## 📊 Request/Response Examples

### Create Resource
```bash
POST /api/resources
Content-Type: application/json

{
  "name": "Sample Resource",
  "description": "This is a sample resource",
  "category": "technology"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Sample Resource",
    "description": "This is a sample resource",
    "category": "technology",
    "status": "active",
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z"
  }
}
```

### List Resources
```bash
GET /api/resources?page=1&limit=10&category=technology&status=active&search=sample
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Sample Resource",
      "description": "This is a sample resource",
      "category": "technology",
      "status": "active",
      "created_at": "2024-01-01T00:00:00.000Z",
      "updated_at": "2024-01-01T00:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  }
}
```

### Get Resource by ID
```bash
GET /api/resources/1
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Sample Resource",
    "description": "This is a sample resource",
    "category": "technology",
    "status": "active",
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z"
  }
}
```

### Update Resource
```bash
PUT /api/resources/1
Content-Type: application/json

{
  "name": "Updated Resource",
  "status": "inactive"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Updated Resource",
    "description": "This is a sample resource",
    "category": "technology",
    "status": "inactive",
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z"
  }
}
```

### Delete Resource
```bash
DELETE /api/resources/1
```

**Response:**
```json
{
  "success": true,
  "message": "Resource deleted successfully"
}
```

## 🔍 Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": [
      {
        "field": "name",
        "message": "Name is required"
      }
    ]
  }
}
```

### Error Codes
- `VALIDATION_ERROR` - Input validation failed
- `NOT_FOUND` - Resource not found
- `INTERNAL_ERROR` - Server internal error
- `DATABASE_ERROR` - Database operation failed

## 🛡️ Security Features

- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing
- **Input Validation**: Request data validation
- **SQL Injection Protection**: Parameterized queries
- **Error Sanitization**: Safe error messages

## 📊 Performance Features

- **Database Indexing**: Optimized queries
- **Pagination**: Efficient data loading
- **Connection Management**: Database connection handling
- **Request Logging**: Performance monitoring
- **Error Logging**: Debug information

## 🧪 Testing

```bash
# Run tests (if implemented)
npm test

# Run with coverage
npm run test:coverage

# Run specific test file
npm test -- --grep "Resource Controller"
```

## 📝 Logging

The application includes comprehensive logging:

- **Request Logging**: All incoming requests with Morgan
- **Error Logging**: Detailed error information
- **Database Logging**: Query execution
- **Server Logging**: Startup and shutdown events

## 🔧 Development Tools

- **TypeScript**: Type safety and modern JavaScript
- **Nodemon**: Hot reload for development
- **ESLint**: Code linting
- **Jest**: Testing framework

## 📚 API Documentation

The API follows RESTful conventions:

- **GET** `/api/resources` - List resources with filters
- **POST** `/api/resources` - Create resource
- **GET** `/api/resources/:id` - Get resource by ID
- **PUT** `/api/resources/:id` - Update resource
- **DELETE** `/api/resources/:id` - Delete resource

## 🌟 Key Features

✅ **Full CRUD Operations** - Create, Read, Update, Delete  
✅ **TypeScript Support** - Type safety throughout  
✅ **SQLite Database** - Lightweight persistence  
✅ **Input Validation** - Request data validation  
✅ **Error Handling** - Comprehensive error management  
✅ **CORS Support** - Cross-origin requests  
✅ **Pagination** - Efficient data loading  
✅ **Filtering** - Advanced query capabilities  
✅ **Security** - Helmet and input sanitization  
✅ **Logging** - Request and error logging  
✅ **Documentation** - Complete API documentation  

## 🎯 Production Ready

This backend service is production-ready with:

- **Environment Configuration** - Configurable settings
- **Error Handling** - Robust error management
- **Security** - Security headers and validation
- **Performance** - Optimized database queries
- **Logging** - Comprehensive logging system
- **Documentation** - Complete API documentation

Built for the Switcheo interview challenge - Problem 5.
