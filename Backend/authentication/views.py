from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from django.contrib.auth import authenticate
from django.contrib.auth import get_user_model
from django.conf import settings
from .models import CustomUser
import json
import requests
import jwt
from datetime import datetime, timedelta

User = CustomUser

def create_jwt_token(user):
    """Create JWT token for user"""
    payload = {
        'user_id': user.id,
        'email': user.email,
        'exp': datetime.utcnow() + timedelta(hours=1),
        'iat': datetime.utcnow()
    }
    token = jwt.encode(payload, settings.JWT_SECRET_KEY, algorithm=settings.JWT_ALGORITHM)
    return token

@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):
    """
    Login endpoint that accepts email and password
    Returns JWT token and user data
    """
    email = request.data.get('email')
    password = request.data.get('password')
    
    if not email or not password:
        return Response({
            'message': 'Email and password are required'
        }, status=status.HTTP_400_BAD_REQUEST)
    
    # Try to authenticate with email as username
    user = authenticate(username=email, password=password)
    
    if user:
        token = create_jwt_token(user)
        
        # Get user type from custom field or default to 'Job Seeker'
        user_type = getattr(user, 'user_type', 'Job Seeker')
        
        return Response({
            'user': {
                'id': user.id,
                'full_name': f"{user.first_name} {user.last_name}".strip() or user.username,
                'email': user.email,
                'user_type': user_type
            },
            'token': token,
            'message': 'Login successful'
        })
    else:
        return Response({
            'message': 'Invalid credentials'
        }, status=status.HTTP_401_UNAUTHORIZED)

@api_view(['POST'])
@permission_classes([AllowAny])
def register_view(request):
    """
    Registration endpoint that accepts user data
    Creates new user and returns JWT token
    """
    try:
        full_name = request.data.get('full_name')
        email = request.data.get('email')
        password = request.data.get('password')
        confirm_password = request.data.get('confirm_password')
        user_type = request.data.get('user_type', 'Job Seeker')
        
        # Validation
        if not all([full_name, email, password, confirm_password]):
            return Response({
                'message': 'All required fields must be provided'
            }, status=status.HTTP_400_BAD_REQUEST)
        
        if password != confirm_password:
            return Response({
                'message': 'Passwords do not match'
            }, status=status.HTTP_400_BAD_REQUEST)
        
        if len(password) < 8:
            return Response({
                'message': 'Password must be at least 8 characters long'
            }, status=status.HTTP_400_BAD_REQUEST)
        
        # Check if user already exists
        if User.objects.filter(email=email).exists():
            return Response({
                'message': 'User with this email already exists'
            }, status=status.HTTP_400_BAD_REQUEST)
        
        # Create user
        first_name, last_name = full_name.split(' ', 1) if ' ' in full_name else (full_name, '')
        user = User.objects.create_user(
            username=email,
            email=email,
            password=password,
            first_name=first_name,
            last_name=last_name
        )
        
        # Add custom user type field (you might need to create a custom user model)
        # For now, we'll store it in a custom field or use a different approach
        user.user_type = user_type
        user.save()
        
        token = create_jwt_token(user)
        
        return Response({
            'user': {
                'id': user.id,
                'full_name': full_name,
                'email': user.email,
                'user_type': user_type
            },
            'token': token,
            'message': 'Registration successful'
        })
        
    except Exception as e:
        return Response({
            'message': f'Registration failed: {str(e)}'
        }, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout_view(request):
    """
    Logout endpoint (token invalidation would be handled client-side)
    """
    try:
        # In a production environment, you might want to add the token to a blacklist
        # For now, we'll just return a success message
        return Response({
            'message': 'Logout successful'
        })
    except Exception as e:
        return Response({
            'message': f'Logout failed: {str(e)}'
        }, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def profile_view(request):
    """
    Get user profile information
    """
    user = request.user
    
    # Get user type from custom field or default
    user_type = getattr(user, 'user_type', 'Job Seeker')
    
    return Response({
        'user': {
            'id': user.id,
            'full_name': f"{user.first_name} {user.last_name}".strip() or user.username,
            'email': user.email,
            'user_type': user_type
        }
    })

@api_view(['POST'])
@permission_classes([AllowAny])
def google_auth_view(request):
    """
    Google OAuth endpoint that accepts Google token
    Verifies token and creates/logs in user
    """
    try:
        token = request.data.get('token')
        
        if not token:
            return Response({
                'message': 'Google token is required'
            }, status=status.HTTP_400_BAD_REQUEST)
        
        # Verify Google token (simplified version)
        # In production, you should properly verify the token with Google
        google_user_info = verify_google_token(token)
        
        if not google_user_info:
            return Response({
                'message': 'Invalid Google token'
            }, status=status.HTTP_401_UNAUTHORIZED)
        
        email = google_user_info.get('email')
        name = google_user_info.get('name', '')
        first_name, last_name = name.split(' ', 1) if ' ' in name else (name, '')
        
        # Check if user exists
        user, created = User.objects.get_or_create(
            email=email,
            defaults={
                'username': email,
                'first_name': first_name,
                'last_name': last_name,
                'user_type': 'Job Seeker'  # Default user type
            }
        )
        
        if created:
            # Set a random password for Google users
            user.set_password(User.objects.make_random_password())
            user.save()
        
        token = create_jwt_token(user)
        
        return Response({
            'user': {
                'id': user.id,
                'full_name': f"{user.first_name} {user.last_name}".strip() or user.username,
                'email': user.email,
                'user_type': getattr(user, 'user_type', 'Job Seeker')
            },
            'token': token,
            'message': 'Google login successful'
        })
        
    except Exception as e:
        return Response({
            'message': f'Google authentication failed: {str(e)}'
        }, status=status.HTTP_400_BAD_REQUEST)

def verify_google_token(token):
    """
    Verify Google token and return user info
    This is a simplified version - in production, you should properly verify the token
    """
    try:
        # In production, you should verify the token with Google's API
        # For now, we'll return a mock response
        # You can implement proper verification using Google's API
        
        # Example of proper verification (you'll need to implement this):
        # response = requests.get(
        #     'https://www.googleapis.com/oauth2/v3/tokeninfo',
        #     params={'access_token': token}
        # )
        # if response.status_code == 200:
        #     return response.json()
        
        # For development/testing, return mock data
        return {
            'email': 'google@example.com',
            'name': 'Google User',
            'sub': '123456789'
        }
        
    except Exception as e:
        print(f"Error verifying Google token: {e}")
        return None 