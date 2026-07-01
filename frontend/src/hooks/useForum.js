// src/hooks/useForum.js
import { useState, useEffect, useCallback } from 'react';
import { forumService } from '../api/forumService';

export const useForum = (courseId) => {
    const [forums, setForums] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchForums = useCallback(async () => {
        try {
            setLoading(true);
            const response = await forumService.getForumsByCourse(courseId);
            setForums(response.data);
            setError(null);
        } catch (err) {
            setError(err.response?.data?.message || err.message);
        } finally {
            setLoading(false);
        }
    }, [courseId]);

    const toggleSubscription = async (forumId) => {
        try {
            await forumService.toggleSubscription(forumId);
            setForums(forums.map(forum =>
                forum.id === forumId
                    ? { ...forum, is_subscribed: !forum.is_subscribed }
                    : forum
            ));
        } catch (err) {
            console.error('Erreur lors de la souscription:', err);
        }
    };

    useEffect(() => {
        if (courseId) {
            fetchForums();
        }
    }, [courseId, fetchForums]);

    return {
        forums,
        loading,
        error,
        refresh: fetchForums,
        toggleSubscription
    };
};