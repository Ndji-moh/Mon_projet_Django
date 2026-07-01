// src/components/thread/PostCard.jsx
import React, { useState } from 'react';
import {
    Card,
    CardContent,
    CardActions,
    Typography,
    IconButton,
    Button,
    Menu,
    MenuItem,
    Divider,
    Tooltip,
    Chip
} from '@mui/material';
import {
    ThumbsUp,
    MessageSquare,
    Flag,
    MoreVertical,
    Edit,
    Trash,
    Share2,
    Bookmark
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Avatar } from '../common/Avatar';
import { AIModerationBadge } from '../ai/AIModerationBadge';

export const PostCard = ({
    post,
    isMainPost = false,
    onReply,
    onEdit,
    onDelete,
    onLike,
    onReport
}) => {
    const [anchorEl, setAnchorEl] = useState(null);
    const [showFullContent, setShowFullContent] = useState(false);

    const handleMenuOpen = (event) => {
        event.stopPropagation();
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const truncateContent = (content, maxLength = 300) => {
        if (content.length <= maxLength || showFullContent) return content;
        return content.slice(0, maxLength) + '...';
    };

    return (
        <Card className={`mb-4 ${isMainPost ? 'border-l-4 border-blue-500' : ''}`}>
            <CardContent>
                <div className="flex items-start gap-4">
                    <Avatar
                        src={post.author.avatar}
                        name={post.author.name}
                        size="md"
                    />

                    <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                            <div>
                                <div className="flex items-center gap-2">
                                    <Typography variant="subtitle1" className="font-semibold">
                                        {post.author.name}
                                    </Typography>
                                    {post.author.role === 'teacher' && (
                                        <Chip label="Enseignant" size="small" color="primary" />
                                    )}
                                    {post.author.role === 'moderator' && (
                                        <Chip label="Modérateur" size="small" color="secondary" />
                                    )}
                                </div>
                                <Typography variant="caption" className="text-gray-500">
                                    {formatDistanceToNow(new Date(post.created_at), {
                                        addSuffix: true,
                                        locale: fr
                                    })}
                                    {post.edited && ' (modifié)'}
                                </Typography>
                            </div>

                            <div className="flex items-center gap-2">
                                {post.moderation_result && (
                                    <AIModerationBadge
                                        score={post.moderation_result.score}
                                        decision={post.moderation_result.decision}
                                    />
                                )}

                                <IconButton size="small" onClick={handleMenuOpen}>
                                    <MoreVertical size={16} />
                                </IconButton>
                            </div>
                        </div>

                        <div className="prose prose-sm max-w-none mb-4">
                            <div
                                dangerouslySetInnerHTML={{
                                    __html: truncateContent(post.content)
                                }}
                            />
                            {post.content.length > 300 && (
                                <Button
                                    size="small"
                                    onClick={() => setShowFullContent(!showFullContent)}
                                    className="mt-2"
                                >
                                    {showFullContent ? 'Voir moins' : 'Voir plus'}
                                </Button>
                            )}
                        </div>

                        {post.attachments?.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-4">
                                {post.attachments.map((file, index) => (
                                    <Chip
                                        key={index}
                                        label={file.name}
                                        size="small"
                                        variant="outlined"
                                        onClick={() => window.open(file.url)}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </CardContent>

            <Divider />

            <CardActions className="px-4 py-2">
                <Button
                    size="small"
                    startIcon={<ThumbsUp size={16} />}
                    onClick={() => onLike?.(post.id)}
                    className={post.liked ? 'text-blue-600' : 'text-gray-600'}
                >
                    {post.likes_count || 0}
                </Button>

                {!isMainPost && (
                    <Button
                        size="small"
                        startIcon={<MessageSquare size={16} />}
                        onClick={() => onReply?.(post.id)}
                    >
                        Répondre
                    </Button>
                )}

                <Button
                    size="small"
                    startIcon={<Bookmark size={16} />}
                >
                    Sauvegarder
                </Button>

                <Button
                    size="small"
                    startIcon={<Share2 size={16} />}
                >
                    Partager
                </Button>

                <div className="flex-1" />

                <Button
                    size="small"
                    startIcon={<Flag size={16} />}
                    onClick={() => onReport?.(post.id)}
                    className="text-gray-500"
                >
                    Signaler
                </Button>
            </CardActions>

            {/* Menu contextuel */}
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
            >
                <MenuItem onClick={() => { onEdit?.(post.id); handleMenuClose(); }}>
                    <Edit size={16} className="mr-2" /> Modifier
                </MenuItem>
                <MenuItem onClick={() => { onDelete?.(post.id); handleMenuClose(); }}>
                    <Trash size={16} className="mr-2" /> Supprimer
                </MenuItem>
                <MenuItem onClick={() => { onReport?.(post.id); handleMenuClose(); }}>
                    <Flag size={16} className="mr-2" /> Signaler
                </MenuItem>
            </Menu>
        </Card>
    );
};