# Course Registration System

A full-stack Course Registration System built with Node.js, Express, MongoDB, Bootstrap, jQuery, and AJAX.

## Features

- User signup/login/logout with session-based authentication
- Password hashing with bcrypt
- Course CRUD (admin only for create/update/delete)
- User enrollment with duplicate prevention
- My Courses page for enrolled courses
- Responsive Bootstrap UI
- AJAX-based forms and dynamic rendering

## Project Structure

- `public/` frontend static assets (HTML/CSS/JS)
- `models/` mongoose schemas
- `controllers/` request handlers
- `routes/` API routes
- `middleware/` auth guards
- `config/` DB connection
- `server.js` application entry

## Setup

1. Install dependencies:
   - `npm install`
2. Create `.env` from `.env.example` and update values.
3. Ensure MongoDB is running.
4. Start app:
   - Development: `npm run dev`
   - Production: `npm start`

## Default URLs

- Home: `http://localhost:5000/`
- Courses: `http://localhost:5000/html/courses.html`
- Signup: `http://localhost:5000/html/signup.html`
- Login: `http://localhost:5000/html/login.html`
