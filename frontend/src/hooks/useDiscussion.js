// src/hooks/useDiscussions.js
import { useState, useEffect, useCallback } from 'react';
import { discussionService } from '../api/discussionService';

export const useDiscussions = (forumId, filters = {}) => {
    const [discussions, setDiscussions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [pagination, setPagination] = useState({
        page: 1,
        totalPages: 1,
        total: 0
    });

    const fetchDiscussions = useCallback(async (page = 1) => {
        try {
            setLoading(true);
            const response = await discussionService.getDiscussions(forumId, {
                ...filters,
                page
            });
            setDiscussions(response.data.results);
            setPagination({
                page: response.data.page,
                totalPages: response.data.total_pages,
                total: response.data.total
            });
            setError(null);
        } catch (err) {
            setError(err.response?.data?.message || err.message);
        } finally {
            setLoading(false);
        }
    }, [forumId, filters]);

    const createDiscussion = async (data) => {
        try {
            const response = await discussionService.createDiscussion(forumId, data);
            setDiscussions([response.data, ...discussions]);
            return response.data;
        } catch (err) {
            throw err;
        }
    };

    const togglePin = async (discussionId) => {
        try {
            await discussionService.togglePin(discussionId);
            setDiscussions(discussions.map(d =>
                d.id === discussionId ? { ...d, pinned: !d.pinned } : d
            ));
        } catch (err) {
            console.error('Erreur toggle pin:', err);
        }
    };

    const toggleLock = async (discussionId) => {
        try {
            await discussionService.toggleLock(discussionId);
            setDiscussions(discussions.map(d =>
                d.id === discussionId ? { ...d, locked: !d.locked } : d
            ));
        } catch (err) {
            console.error('Erreur toggle lock:', err);
        }
    };

    useEffect(() => {
        if (forumId) {
            fetchDiscussions();
        }
    }, [forumId, fetchDiscussions]);

    return {
        discussions,
        loading,
        error,
        pagination,
        createDiscussion,
        togglePin,
        toggleLock,
        refresh: fetchDiscussions
    };
};