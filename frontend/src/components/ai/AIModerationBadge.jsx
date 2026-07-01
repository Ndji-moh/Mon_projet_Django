// src/components/ai/AIModerationBadge.jsx
import React from 'react';
import { Chip, Tooltip, Box } from '@mui/material';
import {
    Shield,
    AlertTriangle,
    CheckCircle,
    XCircle,
    Activity
} from 'lucide-react';

export const AIModerationBadge = ({ score = 0, decision, className = '' }) => {
    const getModerationInfo = () => {
        if (decision === 'approved') {
            return {
                color: 'success',
                icon: <CheckCircle size={14} />,
                label: 'IA Approuvé',
                tooltip: 'Contenu validé par l\'IA'
            };
        }
        if (decision === 'flagged') {
            return {
                color: 'warning',
                icon: <AlertTriangle size={14} />,
                label: 'En révision',
                tooltip: 'Contenu en cours de validation'
            };
        }
        if (decision === 'blocked') {
            return {
                color: 'error',
                icon: <XCircle size={14} />,
                label: 'Bloqué',
                tooltip: 'Contenu bloqué par l\'IA'
            };
        }
        return {
            color: 'default',
            icon: <Activity size={14} />,
            label: 'Non évalué',
            tooltip: 'En attente d\'analyse'
        };
    };

    const info = getModerationInfo();
    const percentage = Math.round(score * 100);

    return (
        <Tooltip title={`Score de modération: ${percentage}% - ${info.tooltip}`}>
            <Chip
                icon={info.icon}
                label={
                    <Box className="flex items-center gap-1">
                        <span>{info.label}</span>
                        {score > 0 && (
                            <span className="text-xs opacity-75">({percentage}%)</span>
                        )}
                    </Box>
                }
                color={info.color}
                size="small"
                variant="outlined"
                className={className}
            />
        </Tooltip>
    );
};

export const ModerationScoreBar = ({ score, className = '' }) => {
    const percentage = Math.round(score * 100);
    const getColor = () => {
        if (percentage >= 90) return 'bg-green-500';
        if (percentage >= 70) return 'bg-yellow-500';
        if (percentage >= 50) return 'bg-orange-500';
        return 'bg-red-500';
    };

    return (
        <div className={`w-full bg-gray-200 rounded-full h-2 ${className}`}>
            <div
                className={`h-2 rounded-full transition-all duration-500 ${getColor()}`}
                style={{ width: `${percentage}%` }}
            />
        </div>
    );
};