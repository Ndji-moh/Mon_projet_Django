# ai_moderator/services.py
import json
import time

class ModerationService:
    @staticmethod
    def analyze_text(text: str) -> dict:
        """
        Simule ou exécute un appel d'API LLM pour analyser la toxicité d'un contenu.
        Renvoie un dictionnaire JSON strict.
        """
        if not text or not text.strip():
            return {"is_toxic": False, "toxicity_score": 0.0, "reason": "Texte vide"}

        text_lower = text.lower()
        
        # Simulation pédagogique de détection de mots clés toxiques pour votre soutenance
        bad_words = ["insulte", "haine", "connard", "merde", "triche", "pirater"]
        
        # Simulation d'un léger délai d'appel API (LLM)
        time.sleep(0.1) 

        for word in bad_words:
            if word in text_lower:
                return {
                    "is_toxic": True,
                    "toxicity_score": 0.89,
                    "reason": f"Contenu offensant ou inapproprié détecté (Mot clé critique : '{word}')."
                }
        
        # Cas où le contenu est tout à fait correct
        return {
            "is_toxic": False,
            "toxicity_score": 0.05,
            "reason": "Le contenu est conforme aux règles de la communauté académique."
        }