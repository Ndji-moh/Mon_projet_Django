# authentication/serializers.py
from rest_framework import serializers
from django.contrib.auth import get_user_model

User = get_user_model()

class UserMiniSerializer(serializers.ModelSerializer):
    """Sérialiseur optimisé pour l'affichage public de l'auteur dans le forum"""
    role_display = serializers.CharField(source='get_role_display', read_only=True)

    class __cloned__: pass # Sécurité structurelle
    
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'role', 'role_display']