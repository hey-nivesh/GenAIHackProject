from django.contrib.auth.models import AbstractUser
from django.db import models

class CustomUser(AbstractUser):
    """
    Custom User model with additional fields
    """
    USER_TYPE_CHOICES = [
        ('Job Seeker', 'Job Seeker'),
        ('Employer', 'Employer'),
        ('Both', 'Both'),
    ]
    
    user_type = models.CharField(
        max_length=20,
        choices=USER_TYPE_CHOICES,
        default='Job Seeker'
    )
    
    # Job Seeker specific fields
    job_title = models.CharField(max_length=100, blank=True, null=True)
    experience_level = models.CharField(max_length=20, blank=True, null=True)
    location = models.CharField(max_length=100, blank=True, null=True)
    salary_range = models.CharField(max_length=50, blank=True, null=True)
    
    # Employer specific fields
    company_name = models.CharField(max_length=100, blank=True, null=True)
    position = models.CharField(max_length=100, blank=True, null=True)
    company_size = models.CharField(max_length=20, blank=True, null=True)
    industry = models.CharField(max_length=50, blank=True, null=True)
    
    class Meta:
        db_table = 'auth_user' 