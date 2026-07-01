// src/pages/ThreadPage.jsx
import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@mui/material';
import { PostCard } from '../components/thread/PostCard';
import { CreatePost } from '../components/thread/CreatePost';
import { ThreadBreadcrumb } from '../components/thread/ThreadBreadcrumb';

export const ThreadPage = () => {
    const { forumId, threadId } = useParams();
    const navigate = useNavigate();

    // Données de test
    const thread = {
        id: threadId,
        title: "Discussion exemple",
        content: "Contenu de la discussion...",
        author: {
            name: "Utilisateur Test",
            avatar: null,
            role: "student"
        },
        created_at: new Date().toISOString(),
        replies_count: 0,
        views_count: 0,
        locked: false,
        pinned: false
    };

    const replies = [];

    const handleReply = (data) => {
        console.log('Nouvelle réponse:', data);
    };

    return (
        <Box className="min-h-screen bg-gray-50">
            <Container maxWidth="lg" className="py-8">
                <ThreadBreadcrumb
                    courseName="Mon Cours LMS"
                    forumName="Forum de discussion"
                    threadTitle={thread.title}
                    isLocked={thread.locked}
                    isPinned={thread.pinned}
                />

                <Box className="mb-8">
                    <PostCard post={thread} isMainPost={true} />
                </Box>

                {replies.length > 0 ? (
                    <Box className="mb-8">
                        <Typography variant="h6" className="mb-4">
                            {replies.length} réponse{replies.length > 1 ? 's' : ''}
                        </Typography>
                        {replies.map((reply) => (
                            <PostCard key={reply.id} post={reply} />
                        ))}
                    </Box>
                ) : (
                    <Box className="text-center py-8 text-gray-500">
                        Aucune réponse pour le moment
                    </Box>
                )}

                <CreatePost
                    threadId={threadId}
                    isReply={true}
                    onPostCreated={handleReply}
                    placeholder="Écrivez votre réponse..."
                />
            </Container>
        </Box>
    );
};