# Novexa LMS

A modern, responsive Learning Management System (LMS) built using the MERN stack.

The platform allows students to discover courses, enroll in courses, access lessons, and manage their learning profile. Instructors can create and manage courses and lessons. Authentication is secured using JWT with role-based access control.

---

## 📚 Project Information

**Company:** Novexa Technologies  
**Program:** Full Stack Development  
**Task:** Task 13 — Learning Management System (LMS)  
**Technology:** MERN Stack  
**Database:** MongoDB  
**Frontend:** React.js + Vite  
**Backend:** Node.js + Express.js  
**Authentication:** JWT  
**Optional Storage:** Cloudinary  

---

# 🎯 Project Objective

The objective of this project is to build a real-world Learning Management System using the MERN stack.

The application demonstrates:

- Full-stack application development
- REST API development
- MongoDB database integration
- JWT authentication
- Role-based access control
- Course management
- Lesson management
- Student enrollment
- Protected routes
- Responsive frontend design
- React routing
- Axios API integration

---

# ✨ Features

## 👨‍🎓 Student Features

- Student registration
- Student login
- JWT authentication
- Browse available courses
- Search and explore courses
- View course details
- View course lessons
- Enroll in courses
- View enrolled courses
- Manage profile
- Protected student pages
- Logout functionality

## 👨‍🏫 Instructor Features

- Instructor registration
- Instructor login
- JWT authentication
- Instructor dashboard
- Create courses
- Update courses
- Delete courses
- View instructor courses
- Create lessons
- Manage course lessons
- Protected instructor routes

## 🔐 Authentication

- JWT-based authentication
- Password hashing
- Protected API routes
- Role-based authorization
- Student and instructor roles
- Persistent login using token storage
- Logout support

## 🎨 UI / UX

- Modern responsive design
- Desktop support
- Mobile support
- Clean navigation
- Course cards
- Dashboard interface
- Authentication pages
- Loading states
- Error handling
- Empty states
- Responsive layouts

---

# 🛠️ Technology Stack

## Frontend

- React.js
- Vite
- React Router DOM
- Axios
- Lucide React
- JavaScript
- CSS

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token
- bcryptjs
- CORS
- dotenv

## Development Tools

- Visual Studio Code
- Git
- GitHub
- MongoDB Atlas / MongoDB Community Edition
- Postman

## Optional

- Cloudinary for course images, videos, and file uploads

---

# 📁 Project Structure

```text
mern-lms/
│
├── Backend/
│   │
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── courseController.js
│   │   ├── lessonController.js
│   │   └── enrollmentController.js
│   │
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Course.js
│   │   ├── Lesson.js
│   │   └── Enrollment.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── courseRoutes.js
│   │   ├── lessonRoutes.js
│   │   └── enrollmentRoutes.js
│   │
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── Frontend/
│   │
│   ├── public/
│   │
│   ├── src/
│   │   │
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── CourseCard.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── ErrorBoundary.jsx
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Courses.jsx
│   │   │   ├── CourseDetails.jsx
│   │   │   ├── MyCourses.jsx
│   │   │   └── Profile.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── .env
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── docs/
│   ├── API.md
│   └── screenshots/
│
├── .gitignore
└── README.md
````

---

# ⚙️ Requirements

Before running the project, install:

* Node.js 18+
* npm
* MongoDB Atlas account or MongoDB Community Edition
* Git
* Visual Studio Code

Check Node.js:

```bash
node --version
```

Check npm:

```bash
npm --version
```

---

# 🚀 Installation

## 1. Clone the Repository

```bash
git clone https://github.com/Jidnyesha11/mern-lms.git
```

Navigate into the project:

```bash
cd Novexa-LMS
```

---

# 🔧 Backend Setup

Open a terminal:

```bash
cd Backend
```

Install dependencies:

```bash
npm install
```

Create:

```text
Backend/.env
```

Add:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_strong_jwt_secret

JWT_EXPIRES_IN=7d

CLIENT_URL=http://localhost:5173
```

### Example

```env
PORT=5000

MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/novexa_lms

JWT_SECRET=novexa_lms_super_secret_key

JWT_EXPIRES_IN=7d

CLIENT_URL=http://localhost:5173
```

> Never upload the real `.env` file to GitHub.

Start the backend:

```bash
npm run dev
```

If the project does not have a development script:

```bash
node server.js
```

Backend should run at:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

Expected response:

```json
{
  "success": true,
  "message": "Novexa LMS API is running"
}
```

---

# 💻 Frontend Setup

Open another terminal:

```bash
cd Frontend
```

Install dependencies:

```bash
npm install
```

Create:

```text
Frontend/.env
```

Add:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The frontend will normally run at:

```text
http://localhost:5173
```

Open the URL in your browser.

---

# 🔐 Authentication Flow

The authentication system works using JWT.

### Registration

```text
User
  ↓
Register Form
  ↓
POST /api/auth/register
  ↓
Validate user
  ↓
Hash password
  ↓
Create MongoDB user
  ↓
Generate JWT
  ↓
Return authentication response
```

### Login

```text
User
  ↓
Login Form
  ↓
POST /api/auth/login
  ↓
Validate credentials
  ↓
Generate JWT
  ↓
Return token
  ↓
Frontend stores authentication state
  ↓
Protected pages become available
```

---

# 👥 User Roles

The application supports two primary roles.

## Student

Students can:

* Browse courses
* View course details
* Enroll in courses
* View enrolled courses
* Access lessons
* Manage their profile

## Instructor

Instructors can:

* Create courses
* Edit courses
* Delete courses
* Create lessons
* Manage their courses
* View their instructor dashboard

---

# 🛡️ Role-Based Access Control

Protected routes check the authenticated user's role.

Example:

```text
Student
   ↓
JWT validation
   ↓
Role = student
   ↓
Student resources allowed
```

Instructor:

```text
Instructor
   ↓
JWT validation
   ↓
Role = instructor
   ↓
Course management allowed
```

Unauthorized users receive an appropriate error response.

---

# 🌐 API Endpoints

## Authentication

### Register

```http
POST /api/auth/register
```

Example request:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123",
  "role": "student"
}
```

### Login

```http
POST /api/auth/login
```

Example:

```json
{
  "email": "john@example.com",
  "password": "Password123"
}
```

### Get Current User

```http
GET /api/auth/me
```

Requires:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

---

# 📚 Course APIs

### Get All Courses

```http
GET /api/courses
```

### Get Course By ID

```http
GET /api/courses/:id
```

### Create Course

```http
POST /api/courses
```

Requires instructor authentication.

### Update Course

```http
PUT /api/courses/:id
```

Requires instructor authentication.

### Delete Course

```http
DELETE /api/courses/:id
```

Requires instructor authentication.

### Get Instructor's Courses

```http
GET /api/courses/mine
```

Requires instructor authentication.

---

# 📖 Lesson APIs

### Get Course Lessons

```http
GET /api/courses/:courseId/lessons
```

### Create Lesson

```http
POST /api/courses/:courseId/lessons
```

Requires instructor authentication.

### Update Lesson

```http
PUT /api/lessons/:id
```

Requires instructor authentication.

### Delete Lesson

```http
DELETE /api/lessons/:id
```

Requires instructor authentication.

---

# 🎓 Enrollment APIs

### Enroll in Course

```http
POST /api/enrollments/:courseId
```

Requires student authentication.

### Get My Courses

```http
GET /api/enrollments/my
```

Requires student authentication.

### Check Enrollment

```http
GET /api/enrollments/check/:courseId
```

Requires authentication.

---

# 🗄️ Database Models

## User

Typical fields:

```text
name
email
password
role
createdAt
updatedAt
```

Roles:

```text
student
instructor
```

---

## Course

Typical fields:

```text
title
description
instructor
category
level
thumbnail
price
lessons
createdAt
updatedAt
```

---

## Lesson

Typical fields:

```text
course
title
description
videoUrl
content
duration
order
createdAt
updatedAt
```

---

## Enrollment

Typical fields:

```text
student
course
enrolledAt
progress
completed
```

---

# 🧪 Testing

## Backend Health Check

Open:

```text
http://localhost:5000/api/health
```

The API should return a successful response.

---

## Frontend Test

Open:

```text
http://localhost:5173
```

Verify:

* Home page loads
* Navigation works
* Register works
* Login works
* Dashboard opens
* Courses load
* Course details open
* Enrollment works
* Protected routes work
* Logout works

---

# 🔎 Testing With Postman

The backend APIs can be tested using Postman.

Recommended testing order:

```text
1. Register Student
2. Login Student
3. Copy JWT token
4. Test protected student endpoints
5. Register Instructor
6. Login Instructor
7. Copy JWT token
8. Test course creation
9. Test course update
10. Test course deletion
11. Test lesson management
12. Test enrollment
```

For protected endpoints use:

```http
Authorization: Bearer YOUR_TOKEN
```

---

# 📱 Responsive Design

The frontend is designed for:

* Desktop
* Laptop
* Tablet
* Mobile

Responsive layouts are implemented using CSS media queries and flexible layouts.

The application should remain usable on small mobile screens as well as larger desktop displays.

---

# ☁️ Cloudinary

Cloudinary can optionally be integrated for:

* Course thumbnails
* Instructor images
* Lesson videos
* Learning materials
* PDF/file uploads

The current LMS can operate without Cloudinary if local/external URLs are used.

---

# 🔒 Security

The application follows common security practices:

* Passwords are hashed before storage
* Passwords are never stored as plain text
* JWT is used for authentication
* Protected routes require authentication
* Role-based authorization is implemented
* Environment variables are used for secrets
* MongoDB credentials are kept outside source code
* CORS is configured for frontend communication
* Sensitive `.env` files are excluded from Git

---

# 🌱 Environment Variables

## Backend

Create:

```text
Backend/.env
```

Required variables:

```env
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

## Frontend

Create:

```text
Frontend/.env
```

Required variable:

```env
VITE_API_URL=http://localhost:5000/api
```

---

# 🚫 Git & Environment Security

Do not commit:

```text
.env
node_modules/
dist/
```

Example `.gitignore`:

```gitignore
node_modules/
.env
.env.local
dist/
build/
coverage/
.DS_Store
npm-debug.log*
```

---

# 🧑‍💻 Development Commands

## Backend

```bash
cd Backend
npm install
npm run dev
```

Production-style start:

```bash
npm start
```

or:

```bash
node server.js
```

---

## Frontend

```bash
cd Frontend
npm install
npm run dev
```

Production build:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

---

# 📊 Sample Data

No external dataset is required for this project.

Sample users can be created through registration.

Example student:

```json
{
  "name": "Demo Student",
  "email": "student@example.com",
  "password": "Student123",
  "role": "student"
}
```

Example instructor:

```json
{
  "name": "Demo Instructor",
  "email": "instructor@example.com",
  "password": "Instructor123",
  "role": "instructor"
}
```

Sample courses can then be created by the instructor.

Example:

```json
{
  "title": "Full Stack Web Development",
  "description": "Learn modern full-stack web development using JavaScript.",
  "category": "Development",
  "level": "Beginner"
}
```

---

# 🖥️ Application Pages

The application includes the following major pages:

```text
/
├── Home
├── Login
├── Register
├── Dashboard
├── Courses
├── Course Details
├── My Courses
├── Profile
└── Instructor Management
```

---

# 🧭 Application Flow

```text
                    ┌───────────────┐
                    │   Home Page   │
                    └───────┬───────┘
                            │
                 ┌──────────┴──────────┐
                 ↓                     ↓
             Register                Login
                 │                     │
                 └──────────┬──────────┘
                            ↓
                    Authentication
                            │
                  ┌─────────┴─────────┐
                  ↓                   ↓
              Student             Instructor
                  │                   │
                  ↓                   ↓
             Dashboard           Dashboard
                  │                   │
          ┌───────┴───────┐     ┌─────┴─────┐
          ↓               ↓     ↓           ↓
       Courses       My Courses Create     Manage
          │                    Course      Lessons
          ↓
       Course
       Details
          │
          ↓
       Enroll
```

---

# 🏗️ Architecture

The project follows a standard MERN architecture.

```text
React Frontend
      │
      │ Axios / HTTP
      ↓
Express REST API
      │
      ↓
Controllers
      │
      ↓
Mongoose Models
      │
      ↓
MongoDB
```

Authentication:

```text
React
  ↓
Login
  ↓
Express
  ↓
JWT
  ↓
Frontend Authentication State
  ↓
Protected API Requests
```

---

# 📌 Future Enhancements

The LMS can be extended with:

* Course search
* Advanced filters
* Course reviews
* Course ratings
* Student progress tracking
* Lesson completion tracking
* Certificates
* Instructor analytics
* Admin dashboard
* Admin user management
* Email verification
* Password reset
* Social login
* Cloudinary video uploads
* PDF learning materials
* Course bookmarks
* Notifications
* Payment integration
* Online quizzes
* Assignments
* Discussion forums
* Live classes
* AI-powered course recommendations

---

# 🧠 Concepts Demonstrated

This project demonstrates practical knowledge of:

### React

* Components
* Props
* State
* Hooks
* Context API
* React Router
* Protected routes
* Forms
* API integration

### Node.js

* Server-side JavaScript
* Express server
* REST APIs
* Middleware
* Error handling

### MongoDB

* Collections
* Documents
* Mongoose schemas
* Relationships
* Queries
* CRUD operations

### Authentication

* Password hashing
* JWT
* Authentication middleware
* Authorization
* Role-based access control

---

# ❓ Interview Questions

## 1. What is an LMS?

An LMS, or Learning Management System, is a software platform used to create, manage, deliver, and track educational courses and learning content.

---

## 2. What is role-based authentication?

Role-based authentication/authorization restricts access to application resources based on the user's role.

For example:

```text
Student → enroll in courses

Instructor → create and manage courses
```

---

## 3. What is JWT?

JWT stands for JSON Web Token.

It is a token-based authentication mechanism that allows a server to securely identify an authenticated user without maintaining traditional server-side sessions.

A JWT generally contains:

```text
Header
Payload
Signature
```

---

## 4. What is Mongoose?

Mongoose is an ODM (Object Data Modeling) library for MongoDB and Node.js.

It provides:

* Schemas
* Models
* Validation
* Queries
* Middleware
* MongoDB integration

---

## 5. What is React Router?

React Router is a routing library for React applications.

It allows the application to display different components based on the URL.

Example:

```text
/login
/register
/courses
/dashboard
/profile
```

---

## 6. What is Axios?

Axios is a JavaScript HTTP client used to communicate with backend APIs.

Example:

```text
React
  ↓
Axios
  ↓
Express API
  ↓
MongoDB
```

---

# 🧩 Troubleshooting

## Backend is not starting

Check:

```bash
node --version
npm --version
```

Then:

```bash
cd Backend
npm install
npm run dev
```

Check that `.env` exists.

---

## MongoDB connection error

Verify:

```env
MONGO_URI=your_mongodb_connection_string
```

Also make sure the MongoDB Atlas network access settings allow your development environment.

---

## Frontend cannot connect to backend

Check:

```env
VITE_API_URL=http://localhost:5000/api
```

Make sure the backend is running:

```text
http://localhost:5000
```

Also verify the frontend is using the correct API base URL.

---

## CORS error

Verify the backend CORS configuration allows:

```text
http://localhost:5173
```

Restart the backend after changing `.env`.

---

## JWT authentication error

Verify:

```env
JWT_SECRET=your_secret
```

The same backend environment must be running with the configured JWT secret.

Logout and login again if an old token is stored in the browser.
---

# 📋 Task Deliverables

| Requirement               | Status |
| ------------------------- | ------ |
| MERN Stack LMS            | ✅      |
| React Frontend            | ✅      |
| Node.js Backend           | ✅      |
| Express.js API            | ✅      |
| MongoDB                   | ✅      |
| Mongoose                  | ✅      |
| JWT Authentication        | ✅      |
| Role-Based Access Control | ✅      |
| Student Management        | ✅      |
| Instructor Management     | ✅      |
| Course Management         | ✅      |
| Lesson Management         | ✅      |
| Student Enrollment        | ✅      |
| Responsive UI             | ✅      |
| GitHub Repository         | ✅      |
| README Documentation      | ✅      |
| Sample Data               | ✅      |
| API Documentation         | ✅      |

---

# 🚀 GitHub Submission

Initialize Git:

```bash
git init
```

Add files:

```bash
git add .
```

Create the first commit:

```bash
git commit -m "feat: complete Novexa LMS MERN application"
```

Connect your GitHub repository:

```bash
git remote add origin YOUR_GITHUB_REPOSITORY_URL
```

Push:

```bash
git branch -M main
git push -u origin main
```

Before pushing, verify that `.env` is ignored:

```bash
git status
```

Make sure real MongoDB credentials and JWT secrets are NOT visible in the repository.

---

# 📦 Submission Checklist

Before submitting the project:

* [ ] Backend starts successfully
* [ ] Frontend starts successfully
* [ ] MongoDB connects successfully
* [ ] Health API works
* [ ] Registration works
* [ ] Login works
* [ ] JWT authentication works
* [ ] Logout works
* [ ] Student role works
* [ ] Instructor role works
* [ ] Courses can be viewed
* [ ] Courses can be created
* [ ] Courses can be updated
* [ ] Courses can be deleted
* [ ] Lessons work
* [ ] Students can enroll
* [ ] My Courses works
* [ ] Protected routes work
* [ ] Mobile layout works
* [ ] Screenshots added
* [ ] README added
* [ ] API documentation added
* [ ] `.env` is not committed
* [ ] GitHub repository is updated

---

# 📁 Recommended Final Repository

```text
Novexa-LMS/
│
├── Backend/
├── Frontend/
├── docs/
│   ├── API.md
│   └── screenshots/
├── .gitignore
└── README.md
```

---

# 👨‍💻 Author

**Jidnyesha**

Full Stack Development Task

**Novexa Technologies**

---

# 🏢 Organization

**Novexa Technologies**

Full Stack Development Program

---

# 📜 License

This project was created for educational and assessment purposes as part of the Novexa Technologies Full Stack Development program.

---

# 🎓 Conclusion

Novexa LMS demonstrates how a modern educational platform can be developed using the MERN stack.

The project combines:

```text
React
+
Node.js
+
Express.js
+
MongoDB
+
Mongoose
+
JWT
=
Full-Stack Learning Management System
```

The application provides a foundation for a scalable educational platform with authentication, authorization, course management, lessons, enrollments, and responsive user interfaces.
