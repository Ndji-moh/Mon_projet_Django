# forum_core/views.py
from rest_framework import viewsets, permissions, status
from rest_framework.response import Response
from forum_core.models import Category, Topic, Post, AIStatus
from forum_core.serializers import CategorySerializer, TopicSerializer, PostSerializer
from forum_core.permissions import IsAuthorOrReadOnly, CanManageAIStatus
from authentication.models import User

class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [permissions.AllowAny]
    def get_permissions(self):
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            # Seul l'admin crée des catégories de haut niveau
            return [permissions.IsAdminUser()]
        return [permissions.IsAuthenticated()]


class TopicViewSet(viewsets.ModelViewSet):
    queryset = Topic.objects.all()
    serializer_class = TopicSerializer
    permission_classes = [permissions.AllowAny]
    
    def get_queryset(self):
        user = self.request.user
        # Les Enseignants et Admins voient tout (même les bloqués pour pouvoir les restaurer)
        if user.is_authenticated and user.role in [User.Roles.TEACHER, User.Roles.ADMIN]:
            return Topic.objects.all().order_by('-is_pinned', '-created_at')
        # Les étudiants ne voient que les sujets approuvés par l'IA
        return Topic.objects.filter(ai_status=AIStatus.APPROVED).order_by('-is_pinned', '-created_at')

    def perform_create(self, serializer):
        # L'auteur est automatiquement l'utilisateur connecté via le LMS
        serializer.save(author=self.request.user)


class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        user = self.request.user
        if user.is_authenticated and user.role in [User.Roles.TEACHER, User.Roles.ADMIN]:
            return Post.objects.all().order_by('created_at')
        return Post.objects.filter(ai_status=AIStatus.APPROVED).order_by('created_at')

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)