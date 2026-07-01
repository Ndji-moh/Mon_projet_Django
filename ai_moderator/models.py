# ai_moderator/models.py
from django.db import models
from django.contrib.contenttypes.models import ContentType
from django.contrib.contenttypes.fields import GenericForeignKey

class AIModerationLog(models.Model):
    # Configuration de la Generic Foreign Key
    content_type = models.ForeignKey(ContentType, on_delete=models.CASCADE)
    object_id = models.PositiveIntegerField()
    content_object = GenericForeignKey('content_type', 'object_id')

    toxicity_score = models.FloatField(verbose_name="Score de toxicité")
    blocking_reason = models.TextField(verbose_name="Raison du blocage / Analyse")
    analyzed_at = models.DateTimeField(auto_now_add=True, verbose_name="Analysé le")

    def __str__(self):
        return f"Log {self.id} - Type: {self.content_type.model} (Score: {self.toxicity_score})"