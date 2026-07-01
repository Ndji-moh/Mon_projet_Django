# forum_core/serializers.py
from rest_framework import serializers
from forum_core.models import Category, Topic, Post, AIStatus
from authentication.serializers import UserMiniSerializer

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'


class PostSerializer(serializers.ModelSerializer):
    # Affichage riche pour le Front-end, mais écriture via l'ID
    author_details = UserMiniSerializer(source='author', read_only=True)
    ai_status = serializers.CharField(read_only=True) # Protégé en création directe

    class Meta:
        model = Post
        fields = ['id', 'topic', 'author', 'author_details', 'content', 'created_at', 'updated_at', 'ai_status']
        read_only_fields = ['author']

    def validate_content(self, value):
        if not value.strip():
            raise serializers.ValidationError("Le contenu de la réponse ne peut pas être vide.")
        return value


class TopicSerializer(serializers.ModelSerializer):
    author_details = UserMiniSerializer(source='author', read_only=True)
    # Récupération imbriquée des réponses approuvées pour ce sujet
    posts = serializers.SerializerMethodField()
    ai_status = serializers.CharField(read_only=True)

    class Meta:
        model = Topic
        fields = ['id', 'title', 'content', 'author', 'author_details', 'category', 'created_at', 'updated_at', 'is_pinned', 'ai_status', 'posts']
        read_only_fields = ['author']

    def validate_title(self, value):
        if len(value.strip()) < 5:
            raise serializers.ValidationError("Le titre du sujet doit contenir au moins 5 caractères.")
        return value

    def get_posts(self, obj):
        # Le Front-end ne doit voir que les messages validés/approuvés par l'IA
        approved_posts = obj.posts.filter(ai_status=AIStatus.APPROVED)
        return PostSerializer(approved_posts, many=True).data