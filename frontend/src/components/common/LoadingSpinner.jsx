// src/components/common/LoadingSpinner.jsx
import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

export const LoadingSpinner = ({ message = 'Chargement...', size = 40 }) => {
    return (
        <Box className="flex flex-col items-center justify-center py-12">
            <CircularProgress size={size} className="text-blue-600 mb-4" />
            <Typography variant="body1" className="text-gray-600 animate-pulse">
                {message}
            </Typography>
        </Box>
    );
};

export const PageLoader = () => {
    return (
        <Box className="fixed inset-0 bg-white bg-opacity-90 flex items-center justify-center z-50">
            <Box className="text-center">
                <CircularProgress size={60} className="text-blue-600 mb-4" />
                <Typography variant="h6" className="text-gray-700">
                    Chargement de la page...
                </Typography>
            </Box>
        </Box>
    );
};

export const SkeletonLoader = () => {
    return (
        <Box className="space-y-4 p-4">
            {[1, 2, 3, 4, 5].map((i) => (
                <Box key={i} className="animate-pulse">
                    <Box className="h-4 bg-gray-200 rounded w-3/4 mb-2"></Box>
                    <Box className="h-3 bg-gray-200 rounded w-1/2"></Box>
                </Box>
            ))}
        </Box>
    );
};