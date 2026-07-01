// src/hooks/useAIModeration.js
import { useState } from 'react';
import { aiModerationService } from '../api/aiModerationService';

export const useAIModeration = () => {
    const [analyzing, setAnalyzing] = useState(false);

    const analyzeContent = async (contentData) => {
        setAnalyzing(true);

        try {
            // Simulation d'un délai d'analyse IA (à remplacer par l'appel API réel)
            await new Promise(resolve => setTimeout(resolve, 2000));

            const response = await aiModerationService.analyzeMessage(contentData);

            return {
                decision: response.data.decision, // 'approved', 'flagged', 'blocked'
                score: response.data.toxicity_score,
                reason: response.data.reason,
                flags: response.data.flags || [],
                suggestions: response.data.suggestions || []
            };

        } catch (error) {
            // En cas d'erreur, on laisse passer le message
            return {
                decision: 'approved',
                score: 0,
                reason: 'Erreur du service de modération',
                flags: []
            };
        } finally {
            setAnalyzing(false);
        }
    };

    return {
        analyzeContent,
        analyzing
    };
};