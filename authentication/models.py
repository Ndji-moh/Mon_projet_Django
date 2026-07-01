# authentication/models.py
from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    class Roles(models.TextChoices):
        STUDENT = 'STUDENT', 'Étudiant'
        TEACHER = 'TEACHER', 'Enseignant'
        ADMIN = 'ADMIN', 'Administrateur'

    email = models.EmailField(unique=True, verbose_name="Adresse email")
    role = models.CharField(
        max_length=15, 
        choices=Roles.choices, 
        default=Roles.STUDENT,
        verbose_name="Rôle dans le LMS"
    )

    # On utilise l'email comme identifiant principal si nécessaire, ou on garde le username du LMS
    REQUIRED_FIELDS = ['email', 'role']

    def __str__(self):
        return f"{self.username} ({self.get_role_display()})"