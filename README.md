Mentora Backend API

A backend system for a mentorship platform where parents manage students and mentors create lessons and sessions. Parents can book sessions for their students, and the platform also provides AI-powered text summarization using Gemini AI.

Features

User Authentication (JWT)

Role-Based Access Control

Student Management (Parent only)

Lesson Management (Mentor only)

Session Scheduling (Mentor only)

Session Booking (Parent only)

AI Text Summarization using Gemini AI

Secure API endpoints with middleware

Tech Stack

Backend Framework

Node.js

Express.js

Database

MongoDB

Mongoose

Authentication

JWT

bcrypt

AI Integration

Google Gemini

Project Structure
Mentora
│
├── config
│   └── db.js
│
├── controllers
│   ├── authController.js
│   ├── studentController.js
│   ├── lessonController.js
│   ├── sessionController.js
│   ├── bookingController.js
│   └── llmController.js
│
├── services
│   └── geminiService.js
│
├── models
│   ├── User.js
│   ├── Student.js
│   ├── Lesson.js
│   ├── Session.js
│   └── Booking.js
│
├── middleware
│   ├── auth.js
│   └── roleMiddleware.js
│
├── routes
│   ├── authRoutes.js
│   ├── studentRoutes.js
│   ├── lessonRoutes.js
│   ├── sessionRoutes.js
│   ├── bookingRoutes.js
│   └── llmRoutes.js
│
├── server.js
├── package.json
└── README.md
Installation

Clone the repository

git clone https://github.com/yourusername/mentora-backend.git

Go to project directory

cd mentora-backend

Install dependencies

npm install
Environment Variables

Create a .env file in the root folder.

PORT=3000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
Run the Server

Start the server

node server.js

or using nodemon

npm run dev

Server will run on

http://localhost:3000
Authentication APIs
Signup

POST /auth/signup

Example Request

{
"name": "Aryan",
"email": "aryan@gmail.com",
"password": "123456",
"role": "parent"
}
Login

POST /auth/login

Response

{
"token": "JWT_TOKEN"
}
Student APIs (Parent Only)

Create Student

POST /students

Get Students

GET /students

Update Student

PUT /students/:id

Delete Student

DELETE /students/:id

Lesson APIs (Mentor Only)

Create Lesson

POST /lessons

Update Lesson

PUT /lessons/:id

Delete Lesson

DELETE /lessons/:id

Session APIs

Create Session (Mentor)

POST /sessions

Get Lesson Sessions

GET /sessions/lesson/:lessonId

Booking APIs (Parent Only)

Book Session

POST /bookings

Example Request

{
"sessionId": "SESSION_ID",
"studentId": "STUDENT_ID"
}
AI Summarization API

POST /llm/summarize

Example Request

{
"text": "Artificial intelligence helps improve education and automate tasks."
}

Example Response

{
"summary": "AI improves education and automates tasks."
}
Security Features

JWT Authentication

Role Based Authorization

Protected Routes

Parent-only Student Management

Mentor-only Lesson Creation

Future Improvements

Prevent duplicate session bookings

Prevent session overbooking

Add pagination for APIs

Add centralized error handling

Add API rate limiting

Author

Aryan Jinjariya
Backend Developer | MERN Stack
