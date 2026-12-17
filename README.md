# Employee Management Frontend

A React.js and Vite-based frontend application for managing employee records using a Java Spring Boot REST API and MySQL database.

## Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- Axios / Fetch API
- Spring Boot REST API
- MySQL
- Git and GitHub

## Features

- View all employees
- Add new employees
- Update employee details
- Delete employee records
- Connect with Spring Boot backend
- Responsive user interface

## Project Requirements

- Node.js
- npm
- Java 17
- Spring Boot backend
- MySQL database

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/vinaykumar37/EmployeeManagementFrontend.git
```

### 2. Open the project folder

```bash
cd EmployeeManagementFrontend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure backend API URL

Copy `.env.example` to `.env` and configure:

```env
VITE_API_BASE_URL=http://localhost:9090/api
```

Make sure the API paths in `src/services/EmployeeService.js` match your Spring Boot controller endpoints.

### 5. Start the frontend

```bash
npm run dev
```

Open:

```text
http://localhost:5173/
```

## Backend Integration

The frontend communicates with the Java Spring Boot backend through REST APIs.

Example employee operations:

- GET - Retrieve employees
- POST - Add employees
- PUT - Update employees
- DELETE - Delete employees

The backend connects to MySQL to store employee records.

## Production Deployment

- Frontend: Vercel
- Backend: Railway
- Database: MySQL

Configure the production API URL using the `VITE_API_BASE_URL` environment variable.

## GitHub Repository

https://github.com/vinaykumar37/EmployeeManagementFrontend

## Developer

Vinay Kumar

Employee Management System - React Frontend.
