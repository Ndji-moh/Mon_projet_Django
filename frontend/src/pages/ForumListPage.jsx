// src/pages/ForumListPage.jsx
import React from 'react';
import { Box, Container } from '@mui/material';
import { ForumList } from '../components/forum/ForumList';
import { ForumHeader } from '../components/forum/ForumHeader';

export const ForumListPage = () => {
    // Données temporaires pour tester
    const forums = [];
    const loading = false;
    const error = null;

    return (
        <Box className="min-h-screen bg-gray-50">
            <Container maxWidth="xl" className="py-8">
                <ForumHeader
                    courseName="Mon Cours LMS"
                />
                <ForumList
                    forums={forums}
                    loading={loading}
                    error={error}
                />
            </Container>
        </Box>
    );
};