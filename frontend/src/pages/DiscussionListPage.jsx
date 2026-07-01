// src/pages/DiscussionListPage.jsx
import React from 'react';
import { Box, Container } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { DiscussionList } from '../components/discussion/DiscussionList';
import { ForumHeader } from '../components/forum/ForumHeader';

export const DiscussionListPage = () => {
    const { forumId } = useParams();
    const navigate = useNavigate();

    return (
        <Box className="min-h-screen bg-gray-50">
            <Container maxWidth="xl" className="py-8">
                <ForumHeader
                    forum={{ name: 'Forum de discussion', course_id: 1 }}
                    courseName="Mon Cours LMS"
                    onBack={() => navigate('/')}
                />
                <DiscussionList forumId={forumId} />
            </Container>
        </Box>
    );
};