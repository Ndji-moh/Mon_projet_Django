// src/api/aiModerationService.js
import axios from './axios';

export const aiModerationService = {
    analyzeMessage: (data) => {
        return axios.post('/moderation/analyze/', data);
    },

    getModerationHistory: (userId) => {
        return axios.get(`/moderation/history/${userId}/`);
    },

    appealModeration: (messageId, reason) => {
        return axios.post(`/moderation/appeal/${messageId}/`, { reason });
    }
};