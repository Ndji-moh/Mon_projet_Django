// src/hooks/useThread.js
import { useState, useEffect, useCallback } from 'react';
import { discussionService } from '../api/discussionService';
import { postService } from '../api/postService';

export const useThread = (threadId) => {
    const [thread, setThread] = useState(null);
    const [replies, setReplies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchThread = useCallback(async () => {
        try {
            setLoading(true);
            const [threadRes, repliesRes] = await Promise.all([
                discussionService.getDiscussionById(threadId),
                discussionService.getReplies(threadId)
            ]);
            setThread(threadRes.data);
            setReplies(repliesRes.data);
            setError(null);
        } catch (err) {
            setError(err.response?.data?.message || err.message);
        } finally {
            setLoading(false);
        }
    }, [threadId]);

    const createReply = async (data) => {
        try {
            const response = await discussionService.createReply(threadId, data);
            setReplies([...replies, response.data]);
            return response.data;
        } catch (err) {
            throw err;
        }
    };

    const likePost = async (postId) => {
        try {
            await postService.toggleLike(postId);
            const updateLikes = (posts) =>
                posts.map(p => {
                    if (p.id === postId) {
                        return {
                            ...p,
                            liked: !p.liked,
                            likes_count: p.liked ? p.likes_count - 1 : p.likes_count + 1
                        };
                    }
                    return p;
                });

            if (thread?.id === postId) {
                setThread(updateLikes([thread])[0]);
            } else {
                setReplies(updateLikes(replies));
            }
        } catch (err) {
            console.error('Erreur like:', err);
        }
    };

    useEffect(() => {
        if (threadId) {
            fetchThread();
        }
    }, [threadId, fetchThread]);

    return {
        thread,
        replies,
        loading,
        error,
        createReply,
        likePost,
        refresh: fetchThread
    };
};