# lms_forum/urls.py
from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from forum_core.views import CategoryViewSet, TopicViewSet, PostViewSet

# Créer la vue current_user qui manquait
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def current_user_view(request):
    """Retourne les informations de l'utilisateur connecté"""
    user = request.user
    return Response({
        'id': user.id,
        'username': user.username,
        'email': user.email,
        'first_name': user.first_name,
        'last_name': user.last_name,
        'is_staff': user.is_staff,
    })

router = DefaultRouter()
router.register(r'categories', CategoryViewSet, basename='category')
router.register(r'topics', TopicViewSet, basename='topic')
router.register(r'posts', PostViewSet, basename='post')

urlpatterns = [
    path('admin/', admin.site.urls),
    
    # API du Forum
    path('api/v1/', include(router.urls)),
    
    # Utilisateur courant (corrigé)
    path('api/v1/users/me/', current_user_view, name='current-user'),
    
    # Authentification DRF pour les tests
    path('api-auth/', include('rest_framework.urls', namespace='rest_framework')),
]