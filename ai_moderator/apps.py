# ai_moderator/apps.py
from django.apps import AppConfig

class AiModeratorConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'ai_moderator'

    def ready(self):
        import ai_moderator.signals  #chargement des signaux obligatoires