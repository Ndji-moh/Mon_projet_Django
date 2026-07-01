// src/components/forum/ForumList.jsx
import React from 'react';
import { Box, Typography, Grid } from '@mui/material';
import { ForumCard } from './ForumCard';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { EmptyState } from '../common/EmptyState';

export const ForumList = ({
    forums = [],
    loading = false,
    error = null,
    onToggleSubscription
}) => {
    if (loading) {
        return <LoadingSpinner message="Chargement des forums..." />;
    }

    if (error) {
        return (
            <Box className="text-center py-8">
                <Typography color="error" variant="h6">
                    Erreur de chargement
                </Typography>
                <Typography color="text.secondary">
                    {error}
                </Typography>
            </Box>
        );
    }

    if (forums.length === 0) {
        return (
            <EmptyState
                type="messages"
                title="Aucun forum disponible"
                description="Revenez plus tard pour découvrir les forums de discussion."
            />
        );
    }

    return (
        <Grid container spacing={3}>
            {forums.map((forum) => (
                <Grid item xs={12} sm={6} lg={4} key={forum.id}>
                    <ForumCard
                        forum={forum}
                        onToggleSubscription={onToggleSubscription}
                    />
                </Grid>
            ))}
        </Grid>
    );
};