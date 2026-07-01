// src/components/thread/ThreadBreadcrumb.jsx
import React from 'react';
import { Breadcrumbs, Link, Typography, Chip } from '@mui/material';
import { Home, Folder, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const ThreadBreadcrumb = ({
    courseName,
    forumName,
    threadTitle,
    isLocked,
    isPinned
}) => {
    const navigate = useNavigate();

    return (
        <div className="mb-6">
            <Breadcrumbs separator="›">
                <Link
                    onClick={() => navigate('/')}
                    className="flex items-center gap-1 cursor-pointer hover:text-blue-600"
                >
                    <Home size={16} />
                    Accueil
                </Link>

                <Link
                    onClick={() => navigate('/courses')}
                    className="flex items-center gap-1 cursor-pointer hover:text-blue-600"
                >
                    <Folder size={16} />
                    {courseName}
                </Link>

                <Link
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-1 cursor-pointer hover:text-blue-600"
                >
                    <MessageSquare size={16} />
                    {forumName}
                </Link>

                <Typography color="text.primary" className="font-medium">
                    {threadTitle}
                </Typography>
            </Breadcrumbs>

            <div className="flex items-center gap-2 mt-2">
                {isPinned && (
                    <Chip
                        label="Discussion épinglée"
                        size="small"
                        color="warning"
                        variant="outlined"
                    />
                )}

                {isLocked && (
                    <Chip
                        label="Discussion verrouillée"
                        size="small"
                        color="error"
                    />
                )}
            </div>
        </div>
    );
};