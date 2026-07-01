# ai_moderator/signals.py
from django.db.models.signals import post_save
from django.dispatch import receiver
from django.contrib.contenttypes.models import ContentType

from forum_core.models import Topic, Post, AIStatus
from .models import AIModerationLog
from .services import ModerationService

@receiver(post_save, sender=Topic)
def moderate_topic(sender, instance, created, **kwargs):
    """Signal pour modérer automatiquement un Sujet (Topic) dès sa création"""
    if created:
        # 1. Analyser le texte combiné (Titre + Contenu)
        text_to_analyze = f"{instance.title} {instance.content}"
        analysis = ModerationService.analyze_text(text_to_analyze)
        
        # 2. Déterminer le statut
        new_status = AIStatus.BLOCKED if analysis["is_toxic"] else AIStatus.APPROVED
        
        # 3. Mettre à jour l'instance sans déclencher de boucle infinie de post_save
        Topic.objects.filter(pk=instance.pk).update(ai_status=new_status)
        
        # 4. Créer le Log de Modération avec la clé générique
        AIModerationLog.objects.create(
            content_type=ContentType.objects.get_for_model(Topic),
            object_id=instance.pk,
            toxicity_score=analysis["toxicity_score"],
            blocking_reason=analysis["reason"]
        )

@receiver(post_save, sender=Post)
def moderate_post(sender, instance, created, **kwargs):
    """Signal pour modérer automatiquement une Réponse (Post) dès sa création"""
    if created:
        # 1. Analyser le contenu de la réponse
        analysis = ModerationService.analyze_text(instance.content)
        
        # 2. Déterminer le statut
        new_status = AIStatus.BLOCKED if analysis["is_toxic"] else AIStatus.APPROVED
        
        # 3. Mettre à jour l'instance
        Post.objects.filter(pk=instance.pk).update(ai_status=new_status)
        
        # 4. Sauvegarder le log
        AIModerationLog.objects.create(
            content_type=ContentType.objects.get_for_model(Post),
            object_id=instance.pk,
            toxicity_score=analysis["toxicity_score"],
            blocking_reason=analysis["reason"]
        )