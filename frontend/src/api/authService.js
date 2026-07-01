// src/api/authService.js
import axios from './axios';

export const authService = {
    // Connexion
    login: (credentials) => {
        return axios.post('/auth/login/', credentials);
    },

    // Inscription
    register: (userData) => {
        return axios.post('/auth/register/', userData);
    },

    // Déconnexion
    logout: () => {
        return axios.post('/auth/logout/');
    },

    // Rafraîchir le token
    refreshToken: (refreshToken) => {
        return axios.post('/auth/token/refresh/', { refresh: refreshToken });
    },

    // Récupérer le profil utilisateur
    getUserProfile: () => {
        return axios.get('/auth/profile/');
    },

    // Mettre à jour le profil
    updateProfile: (data) => {
        return axios.put('/auth/profile/', data);
    },

    // Changer le mot de passe
    changePassword: (data) => {
        return axios.post('/auth/change-password/', data);
    }
};