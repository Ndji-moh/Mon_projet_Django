// src/components/common/Badge.jsx
import React from 'react';
import { Chip } from '@mui/material';
import {
    CheckCircle,
    AlertTriangle,
    XCircle,
    Clock,
    MessageSquare,
    User,
    Star,
    Shield
} from 'lucide-react';

const badgeConfigs = {
    approved: {
        icon: <CheckCircle size={14} />,
        color: 'success',
        label: 'Approuvé'
    },
    pending: {
        icon: <Clock size={14} />,
        color: 'warning',
        label: 'En attente'
    },
    rejected: {
        icon: <XCircle size={14} />,
        color: 'error',
        label: 'Rejeté'
    },
    flagged: {
        icon: <AlertTriangle size={14} />,
        color: 'error',
        label: 'Signalé'
    },
    moderator: {
        icon: <Shield size={14} />,
        color: 'primary',
        label: 'Modérateur'
    },
    teacher: {
        icon: <Star size={14} />,
        color: 'secondary',
        label: 'Enseignant'
    },
    student: {
        icon: <User size={14} />,
        color: 'default',
        label: 'Étudiant'
    }
};

export const Badge = ({ type, label, className = '' }) => {
    const config = badgeConfigs[type] || badgeConfigs.student;

    return (
        <Chip
            icon={config.icon}
            label={label || config.label}
            color={config.color}
            size="small"
            className={className}
        />
    );
};

export const StatusBadge = ({ status }) => {
    const statusStyles = {
        online: 'bg-green-500',
        offline: 'bg-gray-400',
        busy: 'bg-red-500'
    };

    return (
        <span className={`inline-block w-2 h-2 rounded-full ${statusStyles[status] || statusStyles.offline} mr-2`} />
    );
};