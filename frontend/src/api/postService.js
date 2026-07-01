// src/api/postService.js
import axios from './axios';

export const postService = {
    // Créer un post
    createPost: (data) => {
        return axios.post('/posts/', data);
    },

    // Mettre à jour un post
    updatePost: (postId, data) => {
        return axios.put(`/posts/${postId}/`, data);
    },

    // Supprimer un post
    deletePost: (postId) => {
        return axios.delete(`/posts/${postId}/`);
    },

    // Liker/Unlike un post
    toggleLike: (postId) => {
        return axios.post(`/posts/${postId}/like/`);
    },

    // Signaler un post
    reportPost: (postId, reason) => {
        return axios.post(`/posts/${postId}/report/`, { reason });
    },

    // Récupérer les posts d'un utilisateur
    getUserPosts: (userId, params = {}) => {
        return axios.get(`/users/${userId}/posts/`, { params });
    }
};