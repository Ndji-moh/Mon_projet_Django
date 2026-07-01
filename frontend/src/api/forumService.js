// frontend/src/api/forumService.js
import axios from './axios';

export const forumService = {
    // Récupérer les catégories (forums)
    getCategories: async () => {
        const response = await axios.get('/categories/');
        return response.data;
    },

    // Récupérer les topics d'une catégorie
    getTopics: async (categoryId) => {
        const response = await axios.get('/topics/', {
            params: { category: categoryId }
        });
        return response.data;
    },

    // Récupérer les posts d'un topic
    getPosts: async (topicId) => {
        const response = await axios.get('/posts/', {
            params: { topic: topicId }
        });
        return response.data;
    },

    // Créer un topic
    createTopic: async (data) => {
        const response = await axios.post('/topics/', data);
        return response.data;
    },

    // Créer un post
    createPost: async (data) => {
        const response = await axios.post('/posts/', data);
        return response.data;
    },

    // Récupérer l'utilisateur courant
    getCurrentUser: async () => {
        const response = await axios.get('/users/me/');
        return response.data;
    }
};