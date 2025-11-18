# Learning Management System

A full-stack LMS built with Django REST Framework and Next.js, featuring role-based access control for instructors and students.

## Overview

This Learning Management System allows instructors to create courses with rich-text chapters using Plate.js, while students can browse, enroll, and access course materials based on visibility settings.

## Tech Stack

**Backend:**
- Django 5.0 with Django REST Framework
- JWT Authentication (djangorestframework-simplejwt)
- SQLite database
- CORS support

**Frontend:**
- Next.js 16.0.3
- React 19.2.0
- Axios for API calls
- Plate.js for rich-text editing
- Tailwind CSS

## Features

**Instructor:**
- Create and manage courses
- Add chapters with Plate.js rich-text editor
- Toggle chapter visibility (public/private)
- View enrolled students

**Student:**
- Browse available courses
- Enroll in courses
- Access public chapters of enrolled courses
- Read formatted content

**Security:**
- JWT-based authentication
- Role-based permissions
- Protected API endpoints
- Token refresh mechanism

## Installation

### Prerequisites
- Python 3.10+
- Node.js 20+
- Git

### Backend Setup

```bash
cd lms_backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Backend runs at `http://localhost:8000`

### Frontend Setup

```bash
cd lms-frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:3000`

## Project Structure

```
├── lms_backend/
│   ├── users/              # User authentication & models
│   ├── courses/            # Course, Chapter, Enrollment models
│   ├── lms_backend/        # Django settings & config
│   └── requirements.txt
│
└── lms-frontend/
    ├── app/                # Next.js pages
    ├── components/         # React components
    ├── contexts/           # Auth context
    ├── lib/                # API configuration
    └── package.json
```

## API Endpoints

### Authentication
- `POST /api/auth/register/` - Register user
- `POST /api/auth/login/` - Login
- `POST /api/auth/token/refresh/` - Refresh token
- `GET /api/auth/me/` - Get current user

### Courses
- `GET /api/courses/` - List all courses
- `POST /api/courses/` - Create course (instructor)
- `GET /api/courses/{id}/` - Course details
- `PUT /api/courses/{id}/` - Update course (instructor)
- `DELETE /api/courses/{id}/` - Delete course (instructor)
- `POST /api/courses/{id}/enroll/` - Enroll in course (student)

### Chapters
- `GET /api/chapters/?course={id}` - List chapters
- `POST /api/chapters/` - Create chapter (instructor)
- `GET /api/chapters/{id}/` - Chapter details
- `PUT /api/chapters/{id}/` - Update chapter (instructor)
- `DELETE /api/chapters/{id}/` - Delete chapter (instructor)
- `PATCH /api/chapters/{id}/toggle_visibility/` - Toggle visibility (instructor)

### Enrollments
- `GET /api/enrollments/` - List user enrollments

## Database Schema

**Users**
- id, username, email, password (hashed), role (instructor/student)

**Courses**
- id, title, description, instructor_id (FK), timestamps

**Chapters**
- id, course_id (FK), title, content (JSON), is_public, order, timestamps

**Enrollments**
- id, student_id (FK), course_id (FK), enrolled_at

## Usage

**As Instructor:**
1. Register with "instructor" role
2. Login and create a course
3. Add chapters using the rich-text editor
4. Toggle chapter visibility as needed

**As Student:**
1. Register with "student" role
2. Browse available courses
3. Enroll in courses
4. Access public chapters

## Configuration

**Backend (.env):**
```env
SECRET_KEY=your-secret-key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
```

**Frontend (.env):**
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

## License

MIT License

## Author

Amogh Dagar
