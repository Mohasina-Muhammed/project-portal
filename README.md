Project Portal – MERN Stack File Submission System

A full-stack MERN application that allows users to upload project ZIP files along with corresponding PDF documentation, while enforcing submission deadlines and maintaining clean file management.

This system was built as part of an internship to solve real-world project submission and documentation tracking problems.

Features:

User authentication with JWT

Role-ready architecture (admin/user)

Upload project as ZIP file

Upload corresponding documentation as PDF

Deadline enforcement (UI + backend validation)

Projects dashboard with status (Active / Overdue)

Conditional UI rendering based on upload status

Secure file handling with Multer

MongoDB file metadata storage

Clean responsive UI using React + Tailwind CSS

Tech Stack

Frontend:

React (Vite)

Tailwind CSS

Axios

React Router

Backend:

Node.js

Express

MongoDB + Mongoose

Multer (file uploads)

JWT Authentication

Bcrypt password hashing

Folder Structure:
backend/
frontend/

Setup Instructions
1. Clone the repository
git clone <your-repo-url>
2. Backend Setup
cd backend
npm install
cp .env.example .env
npm start
3. Frontend Setup
cd frontend
npm install
npm run dev

Environment Variables

Create a .env file in backend:

PORT=5000
MONGO_URI=mongodb+srv://admin:ayzin@cluster0.qyjhq.mongodb.net/project-management?retryWrites=true&w=majority
JWT_SECRET=supersecretkey123


 Key Learning Highlights:

Handling real-world file upload edge cases

Synchronizing frontend UI with backend file state

Deadline-based validation logic

Debugging JWT, Multer, Axios, and MongoDB integration issues

Designing data models for project-document relationships

screenshots:
![Login Page](screenshots/login.png)
![Dashboard](screenshots/dashboard.png)
![Projects](screenshots/projects.png)

Future Improvements:

Admin review & approval system

Cloud storage integration (AWS S3 / Cloudinary)

Role-based access control middleware

Project deletion with file cleanup

Toast notifications and loading states

repo link:
[project portal](https://github.com/Mohasina-Muhammed/mern-project-portal)

Author:

Mohasina Muhammed
BSc Computer Science | Aspiring Full Stack Developer