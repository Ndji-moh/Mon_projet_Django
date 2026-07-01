// src/utils/formatters.js
import { format, formatDistanceToNow, formatRelative } from 'date-fns';
import { fr } from 'date-fns/locale';

export const formatDate = (date, formatStr = 'dd/MM/yyyy') => {
    if (!date) return '';
    return format(new Date(date), formatStr, { locale: fr });
};

export const formatDateTime = (date) => {
    if (!date) return '';
    return format(new Date(date), "dd MMM yyyy 'à' HH:mm", { locale: fr });
};

export const formatRelativeDate = (date) => {
    if (!date) return '';
    return formatDistanceToNow(new Date(date), { addSuffix: true, locale: fr });
};

export const truncateText = (text, maxLength = 100) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + '...';
};

export const formatNumber = (number) => {
    if (!number) return '0';
    if (number >= 1000000) return (number / 1000000).toFixed(1) + 'M';
    if (number >= 1000) return (number / 1000).toFixed(1) + 'K';
    return number.toString();
};

export const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours === 0) return `${mins} min`;
    return `${hours}h ${mins}min`;
};

export const getUserDisplayName = (user) => {
    if (!user) return 'Anonyme';
    if (user.first_name && user.last_name) {
        return `${user.first_name} ${user.last_name}`;
    }
    return user.username || user.email || 'Utilisateur';
};

export const getRoleLabel = (role) => {
    const roles = {
        admin: 'Administrateur',
        teacher: 'Enseignant',
        moderator: 'Modérateur',
        student: 'Étudiant'
    };
    return roles[role] || 'Utilisateur';
};