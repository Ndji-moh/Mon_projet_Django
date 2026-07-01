// src/api/discussionService.js
import axios from './axios';

export const discussionService = {
    // Récupérer les discussions d'un forum
    getDiscussions: (forumId, params = {}) => {
        return axios.get(`/forums/${forumId}/discussions/`, { params });
    },

    // Récupérer une discussion spécifique
    getDiscussionById: (discussionId) => {
        return axios.get(`/discussions/${discussionId}/`);
    },

    // Créer une nouvelle discussion
    createDiscussion: (forumId, data) => {
        return axios.post(`/forums/${forumId}/discussions/`, data);
    },

    // Mettre à jour une discussion
    updateDiscussion: (discussionId, data) => {
        return axios.put(`/discussions/${discussionId}/`, data);
    },

    // Supprimer une discussion
    deleteDiscussion: (discussionId) => {
        return axios.delete(`/discussions/${discussionId}/`);
    },

    // Épingler/Désépingler une discussion
    togglePin: (discussionId) => {
        return axios.post(`/discussions/${discussionId}/pin/`);
    },

    // Verrouiller/Déverrouiller une discussion
    toggleLock: (discussionId) => {
        return axios.post(`/discussions/${discussionId}/lock/`);
    },

    // Récupérer les réponses d'une discussion
    getReplies: (discussionId, params = {}) => {
        return axios.get(`/discussions/${discussionId}/replies/`, { params });
    },

    // Créer une réponse
    createReply: (discussionId, data) => {
        return axios.post(`/discussions/${discussionId}/replies/`, data);
    }
};