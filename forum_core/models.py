# forum_core/models.py
from django.db import models
from django.conf import settings

class AIStatus(models.TextChoices):
    PENDING = 'PENDING', 'En attente'
    APPROVED = 'APPROVED', 'Approuvé'
    BLOCKED = 'BLOCKED', 'Bloqué'

class Category(models.Model):
    name = models.CharField(max_length=100, unique=True, verbose_name="Nom de la catégorie")
    description = models.TextField(blank=True, verbose_name="Description")
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Créée le")

    class Meta:
        verbose_name_plural = "Categories"

    def __str__(self):
        return self.name

class Topic(models.Model):
    title = models.CharField(max_length=255, verbose_name="Titre du sujet")
    content = models.TextField(verbose_name="Contenu initial")
    author = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='topics')
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name='topics')
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    is_pinned = models.BooleanField(default=False, verbose_name="Épinglé")
    
    ai_status = models.CharField(
        max_length=15, 
        choices=AIStatus.choices, 
        default=AIStatus.PENDING,
        verbose_name="Statut Modération IA"
    )

    def __str__(self):
        return self.title

class Post(models.Model):
    topic = models.ForeignKey(Topic, on_delete=models.CASCADE, related_name='posts')
    author = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='posts')
    content = models.TextField(verbose_name="Contenu de la réponse")
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    ai_status = models.CharField(
        max_length=15, 
        choices=AIStatus.choices, 
        default=AIStatus.PENDING,
        verbose_name="Statut Modération IA"
    )

    def __str__(self):
        return f"Réponse de {self.author.username} sur [{self.topic.title}]"