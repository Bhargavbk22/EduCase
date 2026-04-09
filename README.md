# School Management System - Full Stack

A modern, production-ready full-stack application for managing school data with location-based search, animated UI, and a comprehensive REST API.

⚠️ Note: This is a demonstration project built for learning and evaluation purposes.

In a real-world scenario:
- Adding or modifying school data would be restricted to authorized users (e.g., administrators).
- Public users would only have permission to view and search for schools based on location.

This project simulates both functionalities to showcase full-stack development skills, including backend API design, database management, and an interactive frontend experience.

## Project Structure

Edu Case India/
├── frontend/          # React + Vite Frontend
├── backend/           # Node.js/Express Backend  
└── README.md

## Quick Start

### 1. Backend Setup
cd backend
npm install
cp .env.example .env
# Edit .env with MySQL credentials
mysql -u root -p < database.sql
npm run dev

### 2. Frontend Setup
cd frontend
npm install
npm run dev

### 3. Access
- Frontend: http://localhost:5173
- API Docs: http://localhost:5000/api-docs

## Features

- **Add School (Demo Feature)**  
  Includes an animated form with validation to add a school using basic details such as name, address, latitude, and longitude.  
  ⚠️ In real-world applications, additional details (e.g., contact info, affiliation, facilities) would be included, and only authorized users would have access to this functionality.

- **Location-Based Search**  
  Users can search for schools using any input such as area name, city, or even pincode. The system uses geocoding to convert the input into coordinates.

- **Nearest Schools Listing**  
  Displays schools sorted by proximity (distance) from the searched location using geographical calculations.

- **Detailed School View**  
  Clicking on a school reveals detailed information including name, address, and coordinates.

- **Map Integration**  
  Interactive map (Leaflet) displaying user location and nearby schools with markers.

- **API Documentation**  
  Integrated Swagger UI for easy testing and understanding of backend APIs.

- **Security & Validation**  
  Includes request validation and rate limiting to ensure reliable and secure API usage.
## API Endpoints

POST /addSchool          - Add a new school
GET /listSchools         - List schools by distance
GET /schools/:id         - Get school details
DELETE /schools/:id      - Delete school

## Tech Stack

Frontend: React 19, Vite, Tailwind, Framer Motion
Backend: Node.js, Express, MySQL, Swagger

## Support

Backend Docs: backend/README.md
API Documentation: http://localhost:5000/api-docs

Built with education in mind.
