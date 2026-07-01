// src/components/forum/ForumCard.jsx
import React from 'react';
import {
    Card,
    CardContent,
    CardActions,
    Typography,
    Chip,
    IconButton,
    Tooltip
} from '@mui/material';
import {
    MessageSquare,
    Users,
    BookOpen,
    Bell,
    BellOff,
    MoreVertical,
    Pin
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';

export const ForumCard = ({ forum, onToggleSubscription }) => {
    const navigate = useNavigate();

    const forumTypes = {
        news: { label: 'Annonces', color: 'primary', icon: <Pin size={16} /> },
        discussion: { label: 'Discussion', color: 'secondary', icon: <MessageSquare size={16} /> },
        qa: { label: 'Questions/Réponses', color: 'success', icon: <Users size={16} /> },
        group: { label: 'Groupe', color: 'warning', icon: <BookOpen size={16} /> }
    };

    const typeConfig = forumTypes[forum.type] || forumTypes.discussion;

    return (
        <Card
            className="hover:shadow-lg transition-shadow duration-300 cursor-pointer"
            onClick={() => navigate(`/forums/${forum.id}`)}
        >
            <CardContent>
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-blue-50 rounded-lg">
                            {typeConfig.icon}
                        </div>
                        <Chip
                            label={typeConfig.label}
                            color={typeConfig.color}
                            size="small"
                        />
                    </div>
                    <IconButton
                        size="small"
                        onClick={(e) => {
                            e.stopPropagation();
                            onToggleSubscription?.(forum.id);
                        }}
                    >
                        {forum.is_subscribed ? (
                            <Bell size={18} className="text-blue-600" />
                        ) : (
                            <BellOff size={18} className="text-gray-400" />
                        )}
                    </IconButton>
                </div>

                <Typography variant="h6" className="font-semibold mb-2">
                    {forum.name}
                </Typography>

                <Typography variant="body2" className="text-gray-600 mb-4 line-clamp-2">
                    {forum.description}
                </Typography>

                <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-4">
                        <Tooltip title="Discussions">
                            <div className="flex items-center gap-1">
                                <MessageSquare size={14} />
                                <span>{forum.discussions_count}</span>
                            </div>
                        </Tooltip>
                        <Tooltip title="Messages">
                            <div className="flex items-center gap-1">
                                <Users size={14} />
                                <span>{forum.posts_count}</span>
                            </div>
                        </Tooltip>
                    </div>

                    {forum.last_activity && (
                        <Typography variant="caption" className="text-gray-400">
                            Dernière activité {formatDistanceToNow(new Date(forum.last_activity), {
                                addSuffix: true,
                                locale: fr
                            })}
                        </Typography>
                    )}
                </div>
            </CardContent>

            {forum.pinned && (
                <CardActions className="bg-yellow-50 border-t border-yellow-200">
                    <div className="flex items-center gap-1 text-yellow-700">
                        <Pin size={14} />
                        <Typography variant="caption">Épinglé</Typography>
                    </div>
                </CardActions>
            )}
        </Card>
    );
};