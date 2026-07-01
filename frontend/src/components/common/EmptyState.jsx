// src/components/common/EmptyState.jsx
import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { Inbox, MessageSquare, Users, FileText } from 'lucide-react';

const icons = {
    default: Inbox,
    messages: MessageSquare,
    users: Users,
    files: FileText
};

export const EmptyState = ({
    type = 'default',
    title = 'Aucune donnée trouvée',
    description = 'Il n\'y a rien à afficher pour le moment.',
    action,
    actionLabel,
    onAction
}) => {
    const Icon = icons[type] || icons.default;

    return (
        <Box className="text-center py-12 px-4">
            <Box className="mb-6">
                <Icon size={64} className="text-gray-300 mx-auto" />
            </Box>
            <Typography variant="h6" className="text-gray-700 mb-2">
                {title}
            </Typography>
            <Typography variant="body2" className="text-gray-500 mb-6 max-w-md mx-auto">
                {description}
            </Typography>
            {action && (
                <Button
                    variant="contained"
                    onClick={onAction}
                    startIcon={action}
                >
                    {actionLabel}
                </Button>
            )}
        </Box>
    );
};