// src/components/common/Avatar.jsx
import React from 'react';
import { Avatar as MUIAvatar } from '@mui/material';

export const Avatar = ({ src, name, size = 'md', status, className = '' }) => {
    const sizeClasses = {
        xs: 'w-6 h-6 text-xs',
        sm: 'w-8 h-8 text-sm',
        md: 'w-10 h-10 text-base',
        lg: 'w-12 h-12 text-lg',
        xl: 'w-16 h-16 text-xl'
    };

    const getInitials = (name) => {
        if (!name) return '?';
        return name
            .split(' ')
            .map(word => word[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    const stringToColor = (string) => {
        let hash = 0;
        for (let i = 0; i < string.length; i++) {
            hash = string.charCodeAt(i) + ((hash << 5) - hash);
        }
        const color = `hsl(${hash % 360}, 70%, 45%)`;
        return color;
    };

    return (
        <div className="relative inline-block">
            <MUIAvatar
                src={src}
                alt={name}
                className={`${sizeClasses[size]} ${className}`}
                sx={{
                    bgcolor: stringToColor(name || 'Anonymous'),
                    fontSize: size === 'xs' ? '0.75rem' : 'inherit'
                }}
            >
                {!src && getInitials(name)}
            </MUIAvatar>

            {status && (
                <span className={`
          absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white
          ${status === 'online' ? 'bg-green-500' : ''}
          ${status === 'offline' ? 'bg-gray-400' : ''}
          ${status === 'busy' ? 'bg-red-500' : ''}
        `} />
            )}
        </div>
    );
};

export const AvatarGroup = ({ users, max = 3, size = 'sm' }) => {
    const visibleUsers = users.slice(0, max);
    const remaining = users.length - max;

    return (
        <div className="flex -space-x-2">
            {visibleUsers.map((user, index) => (
                <Avatar
                    key={user.id || index}
                    src={user.avatar}
                    name={user.name}
                    size={size}
                    className="ring-2 ring-white"
                />
            ))}
            {remaining > 0 && (
                <div className={`
          ${size === 'sm' ? 'w-8 h-8 text-xs' : 'w-10 h-10 text-sm'}
          rounded-full bg-gray-200 flex items-center justify-center 
          text-gray-600 font-medium ring-2 ring-white
        `}>
                    +{remaining}
                </div>
            )}
        </div>
    );
};