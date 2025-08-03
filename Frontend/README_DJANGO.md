# ZenithWork Django Backend

This is the Django backend for the ZenithWork application with authentication and Google OAuth integration.

## Setup Instructions

### 1. Install Dependencies
```bash
pip install -r requirements.txt
```

### 2. Run Migrations
```bash
python manage.py makemigrations
python manage.py migrate
```

### 3. Create Superuser (Optional)
```bash
python manage.py createsuperuser
```

### 4. Start the Server
```bash
python manage.py runserver
```

The server will run on `http://localhost:8000`

## API Endpoints

### Authentication Endpoints
- `POST /api/auth/login/` - User login
- `POST /api/auth/register/` - User registration
- `POST /api/auth/logout/` - User logout
- `GET /api/auth/profile/` - Get user profile
- `POST /auth/google/` - Google OAuth authentication

### Admin Interface
- `http://localhost:8000/admin/` - Django admin interface

## Features

- ✅ JWT Token Authentication
- ✅ User Registration and Login
- ✅ Google OAuth Integration
- ✅ Custom User Model with User Types
- ✅ CORS Configuration for React Frontend
- ✅ REST API Endpoints
- ✅ Admin Interface

## Project Structure

```
zenithwork_backend/
├── zenithwork_backend/
│   ├── __init__.py
│   ├── settings.py
│   ├── urls.py
│   ├── wsgi.py
│   └── asgi.py
├── authentication/
│   ├── __init__.py
│   ├── admin.py
│   ├── apps.py
│   ├── models.py
│   ├── urls.py
│   └── views.py
├── manage.py
├── requirements.txt
└── README_DJANGO.md
```

## Configuration

### Environment Variables
The following settings are configured in `settings.py`:

- **Google OAuth**: Client ID and Secret are configured
- **CORS**: Allowed origins include `http://localhost:3000`
- **JWT**: Token lifetime and settings configured
- **Database**: SQLite (can be changed to PostgreSQL/MySQL)

### Custom User Model
The application uses a custom user model with additional fields:
- `user_type`: Job Seeker, Employer, or Both
- Job Seeker fields: job_title, experience_level, location, salary_range
- Employer fields: company_name, position, company_size, industry

## Testing the API

### 1. Registration
```bash
curl -X POST http://localhost:8000/api/auth/register/ \
  -H "Content-Type: application/json" \
  -d '{
    "full_name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "confirm_password": "password123",
    "user_type": "Job Seeker"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### 3. Get Profile (with token)
```bash
curl -X GET http://localhost:8000/api/auth/profile/ \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Frontend Integration

The Django backend is configured to work with the React frontend running on `http://localhost:3000`. The frontend can:

- Register new users
- Login with email/password
- Login with Google OAuth
- Access protected routes
- Get user profile information

## Security Notes

- Change the `SECRET_KEY` in production
- Use environment variables for sensitive data
- Implement proper Google token verification
- Add rate limiting for production
- Use HTTPS in production
- Consider adding token blacklisting for logout 