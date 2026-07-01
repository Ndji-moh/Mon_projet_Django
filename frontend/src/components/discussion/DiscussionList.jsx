// src/components/discussion/DiscussionList.jsx
import React from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Typography,
    Box,
    IconButton,
    Tooltip,
    Chip
} from '@mui/material';
import {
    MessageCircle,
    Eye,
    Lock,
    Pin,
    MoreVertical,
    AlertTriangle
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';
import { useNavigate } from 'react-router-dom';

export const DiscussionList = ({
    forumId,
    discussions = [],
    loading = false,
    error = null,
    onDiscussionClick,
    onTogglePin,
    onToggleLock
}) => {
    const navigate = useNavigate();

    const handleRowClick = (discussionId) => {
        if (onDiscussionClick) {
            onDiscussionClick(discussionId);
        } else {
            navigate(`/forums/${forumId}/discussions/${discussionId}`);
        }
    };

    if (loading) {
        return (
            <Box className="text-center py-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <Typography className="text-gray-600">Chargement des discussions...</Typography>
            </Box>
        );
    }

    if (error) {
        return (
            <Box className="text-center py-8">
                <Typography color="error" variant="h6">
                    Erreur lors du chargement
                </Typography>
                <Typography color="text.secondary">{error}</Typography>
            </Box>
        );
    }

    if (discussions.length === 0) {
        return (
            <Box className="text-center py-12">
                <MessageCircle size={48} className="text-gray-300 mx-auto mb-4" />
                <Typography variant="h6" className="text-gray-500">
                    Aucune discussion trouvée
                </Typography>
                <Typography variant="body2" className="text-gray-400">
                    Soyez le premier à créer une discussion dans ce forum
                </Typography>
            </Box>
        );
    }

    return (
        <TableContainer
            component={Paper}
            elevation={0}
            className="border border-gray-200 rounded-xl overflow-hidden"
        >
            <Table>
                <TableHead>
                    <TableRow className="bg-gray-50">
                        <TableCell width={50}></TableCell>
                        <TableCell>Titre de la discussion</TableCell>
                        <TableCell width={200}>Auteur</TableCell>
                        <TableCell align="center" width={100}>Réponses</TableCell>
                        <TableCell align="center" width={100}>Vues</TableCell>
                        <TableCell width={200}>Dernier message</TableCell>
                        <TableCell width={50}></TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {discussions.map((discussion) => (
                        <TableRow
                            key={discussion.id}
                            hover
                            onClick={() => handleRowClick(discussion.id)}
                            className="cursor-pointer transition-colors hover:bg-blue-50"
                        >
                            <TableCell>
                                <Box className="flex items-center">
                                    {discussion.pinned && (
                                        <Tooltip title="Épinglé">
                                            <Pin size={16} className="text-yellow-500 mr-2" />
                                        </Tooltip>
                                    )}
                                    {discussion.locked && (
                                        <Tooltip title="Verrouillé">
                                            <Lock size={16} className="text-gray-400" />
                                        </Tooltip>
                                    )}
                                </Box>
                            </TableCell>

                            <TableCell>
                                <Typography variant="subtitle2" className="font-semibold">
                                    {discussion.title}
                                </Typography>
                                {discussion.status === 'flagged' && (
                                    <Chip
                                        size="small"
                                        color="error"
                                        label="Signalé"
                                        icon={<AlertTriangle size={14} />}
                                        className="mt-1"
                                    />
                                )}
                            </TableCell>

                            <TableCell>
                                <Typography variant="body2">
                                    {discussion.author?.name || 'Anonyme'}
                                </Typography>
                            </TableCell>

                            <TableCell align="center">
                                <Box className="flex items-center justify-center gap-1">
                                    <MessageCircle size={16} className="text-blue-500" />
                                    <Typography variant="body2">
                                        {discussion.replies_count || 0}
                                    </Typography>
                                </Box>
                            </TableCell>

                            <TableCell align="center">
                                <Box className="flex items-center justify-center gap-1">
                                    <Eye size={16} className="text-gray-400" />
                                    <Typography variant="body2">
                                        {discussion.views_count || 0}
                                    </Typography>
                                </Box>
                            </TableCell>

                            <TableCell>
                                {discussion.last_reply ? (
                                    <Box>
                                        <Typography variant="body2">
                                            {discussion.last_reply.author?.name || 'Anonyme'}
                                        </Typography>
                                        <Typography variant="caption" className="text-gray-500">
                                            {formatDistanceToNow(new Date(discussion.last_reply.created_at), {
                                                addSuffix: true,
                                                locale: fr
                                            })}
                                        </Typography>
                                    </Box>
                                ) : (
                                    <Typography variant="caption" className="text-gray-400 italic">
                                        Aucune réponse
                                    </Typography>
                                )}
                            </TableCell>

                            <TableCell>
                                <IconButton size="small" onClick={(e) => e.stopPropagation()}>
                                    <MoreVertical size={16} />
                                </IconButton>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};