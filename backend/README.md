# School Management System - Backend API

A modern, production-ready REST API for managing schools with location-based search, distance calculation, and comprehensive validation.

## 🚀 Features

- ✅ **Add School**: Create new school entries with coordinates
- ✅ **List Schools**: Fetch schools sorted by distance from user location
- ✅ **Distance Calculation**: Haversine formula for accurate km measurements
- ✅ **Input Validation**: Comprehensive validation using express-validator
- ✅ **Rate Limiting**: Protect API from abuse
- ✅ **CORS Support**: Frontend integration ready
- ✅ **Error Handling**: Global error handling middleware
- ✅ **Pagination**: Support for paginated results
- ✅ **Search Filter**: Filter schools by name or address
- ✅ **Logging**: Request logging with Morgan
- ✅ **Swagger Docs**: Interactive API documentation
- ✅ **Health Check**: Server status endpoint

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | Latest LTS | Runtime |
| Express.js | 4.18+ | API Framework |
| MySQL | 8.0+ | Database |
| mysql2 | 3.6+ | MySQL Driver |
| express-validator | 7.0+ | Input Validation |
| cors | 2.8+ | Cross-Origin Support |
| morgan | 1.10+ | HTTP Logging |
| express-rate-limit | 7.1+ | Rate Limiting |
| swagger-jsdoc | 6.2+ | API Documentation |
| dotenv | 16.3+ | Environment Variables |

## 📋 Prerequisites

- **Node.js** v16 or higher
- **MySQL** v8.0 or higher
- **npm** or **yarn** package manager
- **Git** for version control

## 🔧 Installation

### 1. Clone or Download the Project

```bash
cd backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Edit `.env` with your database credentials:

```env
# MySQL Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=edu_case_schools

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Configuration
FRONTEND_URL=http://localhost:5173

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# API Configuration
API_VERSION=v1
API_URL=http://localhost:5000
```

### 4. Create MySQL Database

```bash
mysql -u root -p
```

Then run:

```sql
CREATE DATABASE IF NOT EXISTS edu_case_schools;
USE edu_case_schools;

CREATE TABLE IF NOT EXISTS schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  address VARCHAR(500) NOT NULL,
  latitude FLOAT NOT NULL,
  longitude FLOAT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_name (name),
  INDEX idx_location (latitude, longitude)
);
```

Or run the SQL file:

```bash
mysql -u root -p edu_case_schools < database.sql
```

## 🚀 Running the Server

### Development Mode (with auto-reload)

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

### Expected Output

```
╔════════════════════════════════════════════════════════╗
║                                                        ║
║  🎓 School Management System API                      ║
║  ✓ Server running on port 5000                        ║
║  ✓ Environment: development                           ║
║  ✓ Database: edu_case_schools                         ║
║                                                        ║
║  📚 API Documentation:                                 ║
║  ➜ http://localhost:5000/api-docs                     ║
║                                                        ║
║  🏥 Health Check:                                      ║
║  ➜ http://localhost:5000/health                       ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
```

## 📚 API Documentation

### Interactive Documentation

Visit: `http://localhost:5000/api-docs` (Swagger UI)

### Base URL

```
http://localhost:5000
```

---

## 📌 API Endpoints

### 1️⃣ **Add School** ⭐

Creates a new school entry in the database.

**Endpoint:** `POST /addSchool`

**Request Body:**

```json
{
  "name": "Delhi Public School",
  "address": "Sector 45, Noida, Uttar Pradesh",
  "latitude": 28.5355,
  "longitude": 77.3910
}
```

**Success Response (201):**

```json
{
  "success": true,
  "message": "School added successfully",
  "data": {
    "id": 1,
    "name": "Delhi Public School",
    "address": "Sector 45, Noida, Uttar Pradesh",
    "latitude": 28.5355,
    "longitude": 77.3910,
    "createdAt": "2024-04-09T10:30:00.000Z"
  }
}
```

**Error Response (400):**

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "name",
      "message": "School name is required"
    }
  ]
}
```

**Validation Rules:**

- `name`: Required, 2-255 characters
- `address`: Required, 5-500 characters
- `latitude`: Required, number between -90 and 90
- `longitude`: Required, number between -180 and 180

---

### 2️⃣ **List Schools** (with Distance Calculation)

Fetches all schools sorted by distance from user's location.

**Endpoint:** `GET /listSchools?latitude=28.7041&longitude=77.1025&page=1&limit=10`

**Query Parameters:**

| Parameter | Type | Required | Example | Description |
|-----------|------|----------|---------|-------------|
| latitude | float | ✅ Yes | 28.7041 | User's latitude (-90 to 90) |
| longitude | float | ✅ Yes | 77.1025 | User's longitude (-180 to 180) |
| page | integer | ❌ No | 1 | Page number (default: 1) |
| limit | integer | ❌ No | 10 | Items per page, max 100 (default: 10) |
| search | string | ❌ No | "Delhi" | Search by name or address |

**Success Response (200):**

```json
{
  "success": true,
  "message": "Found 5 nearby schools",
  "data": {
    "schools": [
      {
        "id": 1,
        "name": "Delhi Public School",
        "address": "Sector 45, Noida",
        "latitude": 28.5355,
        "longitude": 77.3910,
        "distance": 18.67,
        "createdAt": "2024-04-09T10:30:00.000Z"
      },
      {
        "id": 2,
        "name": "Apex School",
        "address": "Sector 62, Noida",
        "latitude": 28.5746,
        "longitude": 77.3891,
        "distance": 25.34,
        "createdAt": "2024-04-09T11:15:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 5,
      "hasMore": false
    },
    "userLocation": {
      "latitude": 28.7041,
      "longitude": 77.1025
    }
  }
}
```

**Features:**
- ✓ Sorted by distance (nearest first)
- ✓ Uses Haversine formula for accuracy
- ✓ Distance in kilometers
- ✓ Pagination metadata
- ✓ Search filtering

---

### 3️⃣ **Get School by ID**

Fetch details of a specific school.

**Endpoint:** `GET /schools/:id`

**Response:**

```json
{
  "success": true,
  "message": "School retrieved successfully",
  "data": {
    "id": 1,
    "name": "Delhi Public School",
    "address": "Sector 45, Noida, Uttar Pradesh",
    "latitude": 28.5355,
    "longitude": 77.3910,
    "createdAt": "2024-04-09T10:30:00.000Z"
  }
}
```

---

### 4️⃣ **Delete School**

Remove a school from the database.

**Endpoint:** `DELETE /schools/:id`

**Success Response (200):**

```json
{
  "success": true,
  "message": "School deleted successfully",
  "data": null
}
```

---

### 5️⃣ **Health Check**

Check if the server is running.

**Endpoint:** `GET /health`

**Response:**

```json
{
  "status": "Server is running",
  "timestamp": "2024-04-09T10:30:00.000Z"
}
```

---

## 📊 Distance Calculation

The API uses the **Haversine formula** to calculate great-circle distances between two points on a sphere given their longitude and latitude.

**Formula:**
```
a = sin²(Δφ/2) + cos φ1 ⋅ cos φ2 ⋅ sin²(Δλ/2)
c = 2 ⋅ atan2( √a, √(1−a) )
d = R ⋅ c

Where:
- φ is latitude, λ is longitude
- R is Earth's radius (6,371 km)
- All angles in radians
```

**Example:**
- User at: 28.7041°N, 77.1025°E (Delhi)
- School at: 28.5355°N, 77.3910°E (Noida)
- Distance: ~18.67 km

---

## 🔒 Error Handling

The API includes comprehensive error handling:

### Common Error Codes

| Code | Message | Cause |
|------|---------|-------|
| 400 | Validation failed | Invalid input parameters |
| 400 | School name is required | Missing required field |
| 404 | School not found | Invalid school ID |
| 429 | Too many requests | Rate limit exceeded |
| 500 | Internal server error | Server-side issue |

**Error Response Format:**

```json
{
  "success": false,
  "message": "Error description",
  "statusCode": 400,
  "errors": [
    {
      "field": "latitude",
      "message": "Latitude must be between -90 and 90"
    }
  ]
}
```

---

## 🛡️ Security Features

### Rate Limiting

- **Window**: 15 minutes (900,000 ms)
- **Max Requests**: 100 per IP
- Prevents API abuse and DoS attacks

### Input Validation

- All inputs are validated using express-validator
- Type checking for numbers
- Length validation for strings
- Range checking for coordinates

### CORS

- Configured to accept requests from frontend (http://localhost:5173)
- Configurable via `FRONTEND_URL` in `.env`

### SQL Injection Protection

- Using parameterized queries (prepared statements)
- All user inputs are escaped

---

## 📦 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js          # Database connection & initialization
│   ├── controllers/
│   │   └── schoolController.js  # Business logic for school operations
│   ├── routes/
│   │   └── schoolRoutes.js      # API route definitions
│   ├── models/
│   │   └── schoolModel.js       # Database queries & models
│   ├── utils/
│   │   └── helpers.js           # Helper functions (distance, validation)
│   ├── middlewares/
│   │   └── validators.js        # Validation & error handling
│   ├── app.js                   # Express app configuration
│   └── server.js                # Server entry point
├── package.json                 # Dependencies
├── .env.example                 # Environment variables template
├── .gitignore                   # Git ignore rules
└── School_Management_API.postman_collection.json  # Postman collection
```

---

## 🧪 Testing with Postman

### Import Collection

1. Open **Postman**
2. Click **Import** → Choose `School_Management_API.postman_collection.json`
3. Set the `baseUrl` variable to `http://localhost:5000`

### Sample Requests

#### Add Multiple Schools

```bash
curl -X POST http://localhost:5000/addSchool \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Delhi Public School",
    "address": "Sector 45, Noida",
    "latitude": 28.5355,
    "longitude": 77.3910
  }'
```

#### List Nearby Schools

```bash
curl "http://localhost:5000/listSchools?latitude=28.7041&longitude=77.1025&limit=10"
```

#### Get School by ID

```bash
curl "http://localhost:5000/schools/1"
```

#### Delete School

```bash
curl -X DELETE "http://localhost:5000/schools/1"
```

---

## 🚀 Deployment

### Deploy on Render

1. Create account at [render.com](https://render.com)
2. Create new Web Service
3. Connect GitHub repository
4. Set environment variables from `.env.example`
5. Build command: `npm install`
6. Start command: `npm start`

### Deploy on Railway

1. Create account at [railway.app](https://railway.app)
2. Create new project and connect repository
3. Add MySQL plugin
4. Set environment variables
5. Deploy

### Use Cloud MySQL

- **PlanetScale**: Free MySQL hosting
- **Railway**: Managed PostgreSQL/MySQL
- **AWS RDS**: Enterprise-grade database

---

## 📝 Logging

The API uses **Morgan** for HTTP request logging:

```
GET /listSchools?latitude=28.7041&longitude=77.1025 200 5.234 ms
POST /addSchool 201 12.456 ms
DELETE /schools/1 200 3.123 ms
```

---

## 🐛 Troubleshooting

### Database Connection Error

```
✗ Error: connect ECONNREFUSED 127.0.0.1:3306
```

**Solution:**
- Ensure MySQL is running: `sudo systemctl start mysql`
- Check credentials in `.env`
- Verify database exists: `SHOW DATABASES;`

### Port Already in Use

```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solution:**
- Change PORT in `.env`
- Or kill the process: `lsof -ti:5000 | xargs kill -9`

### Rate Limit Exceeded

```
429: Too many requests from this IP
```

**Solution:**
- Wait 15 minutes or adjust `RATE_LIMIT_WINDOW_MS` in `.env`

---

## 📞 API Support

- **Documentation**: http://localhost:5000/api-docs
- **Health Check**: http://localhost:5000/health
- **Issues**: Check server logs

---

## 📄 License

MIT License - Feel free to use this project

---

**Built with ❤️ for Education**
