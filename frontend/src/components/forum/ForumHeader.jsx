// src/components/forum/ForumHeader.jsx
import React from 'react';
import {
    Box,
    Typography,
    Breadcrumbs,
    Link,
    Button,
    IconButton,
    Tooltip
} from '@mui/material';
import {
    ArrowLeft,
    Plus,
    Search,
    Filter,
    LayoutGrid,
    List
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const ForumHeader = ({
    forum,
    courseName,
    onBack,
    onNewDiscussion,
    viewMode,
    onViewModeChange
}) => {
    const navigate = useNavigate();

    return (
        <Box className="mb-6">
            {/* Breadcrumbs */}
            <Breadcrumbs className="mb-4">
                <Link
                    color="inherit"
                    href="/"
                    onClick={(e) => {
                        e.preventDefault();
                        navigate('/');
                    }}
                    className="hover:text-blue-600"
                >
                    Accueil
                </Link>
                <Link
                    color="inherit"
                    href={`/courses/${forum?.course_id}`}
                    className="hover:text-blue-600"
                >
                    {courseName || 'Cours'}
                </Link>
                <Typography color="text.primary">
                    {forum?.name || 'Forum'}
                </Typography>
            </Breadcrumbs>

            {/* Header avec actions */}
            <Box className="flex items-start justify-between">
                <Box className="flex items-start gap-4">
                    {onBack && (
                        <IconButton
                            onClick={onBack}
                            className="mt-1"
                        >
                            <ArrowLeft size={20} />
                        </IconButton>
                    )}

                    <Box>
                        <Typography variant="h4" className="font-bold mb-2">
                            {forum?.name}
                        </Typography>
                        {forum?.description && (
                            <Typography variant="body1" className="text-gray-600">
                                {forum.description}
                            </Typography>
                        )}
                    </Box>
                </Box>

                <Box className="flex items-center gap-2">
                    <Tooltip title="Rechercher">
                        <IconButton>
                            <Search size={20} />
                        </IconButton>
                    </Tooltip>

                    <Tooltip title="Filtrer">
                        <IconButton>
                            <Filter size={20} />
                        </IconButton>
                    </Tooltip>

                    <Tooltip title={viewMode === 'grid' ? 'Vue liste' : 'Vue grille'}>
                        <IconButton onClick={onViewModeChange}>
                            {viewMode === 'grid' ? <List size={20} /> : <LayoutGrid size={20} />}
                        </IconButton>
                    </Tooltip>

                    {onNewDiscussion && (
                        <Button
                            variant="contained"
                            startIcon={<Plus size={18} />}
                            onClick={onNewDiscussion}
                            className="ml-2"
                        >
                            Nouvelle discussion
                        </Button>
                    )}
                </Box>
            </Box>
        </Box>
    );
};