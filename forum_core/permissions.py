# forum_core/permissions.py
from rest_framework import permissions
from authentication.models import User

class IsAuthorOrReadOnly(permissions.BasePermission):
    """
    Seul l'auteur d'un message/sujet peut le modifier ou le supprimer.
    Tout le monde (authentifié) peut lire.
    """
    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.author == request.user


class CanManageAIStatus(permissions.BasePermission):
    """
    Seuls les Enseignants (TEACHER) et les Admins (ADMIN) peuvent 
    modifier manuellement le statut de modération IA (Faux positifs).
    """
    def has_object_permission(self, request, view, obj):
        # Si on tente de modifier le statut de l'IA
        if 'ai_status' in request.data:
            return request.user.role in [User.Roles.TEACHER, User.Roles.ADMIN]
        return True