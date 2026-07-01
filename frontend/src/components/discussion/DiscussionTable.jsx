// src/components/discussion/DiscussionTable.jsx
import React from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    IconButton,
    Tooltip
} from '@mui/material';
import { Pin, Lock, MessageCircle, Eye } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export const DiscussionTable = ({ discussions, onDiscussionClick }) => {
    return (
        <TableContainer
            component={Paper}
            elevation={0}
            className="border rounded-lg"
        >
            <Table>
                <TableHead>
                    <TableRow className="bg-gray-50">
                        <TableCell width={40}></TableCell>
                        <TableCell>Discussion</TableCell>
                        <TableCell width={150}>Auteur</TableCell>
                        <TableCell width={80} align="center">Réponses</TableCell>
                        <TableCell width={80} align="center">Vues</TableCell>
                        <TableCell width={180}>Dernier message</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {discussions.map((discussion) => (
                        <TableRow
                            key={discussion.id}
                            hover
                            onClick={() => onDiscussionClick?.(discussion.id)}
                            className="cursor-pointer"
                        >
                            <TableCell>
                                <div className="flex gap-1">
                                    {discussion.pinned && (
                                        <Tooltip title="Épinglé">
                                            <Pin size={14} className="text-yellow-500" />
                                        </Tooltip>
                                    )}
                                    {discussion.locked && (
                                        <Tooltip title="Verrouillé">
                                            <Lock size={14} className="text-gray-400" />
                                        </Tooltip>
                                    )}
                                </div>
                            </TableCell>
                            <TableCell>
                                <div className="font-medium">{discussion.title}</div>
                                {discussion.tags && (
                                    <div className="flex gap-1 mt-1">
                                        {discussion.tags.map((tag) => (
                                            <span key={tag} className="text-xs px-2 py-0.5 bg-gray-100 rounded">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </TableCell>
                            <TableCell>
                                <div className="text-sm">{discussion.author.name}</div>
                            </TableCell>
                            <TableCell align="center">
                                <div className="flex items-center justify-center gap-1">
                                    <MessageCircle size={14} />
                                    <span>{discussion.replies_count}</span>
                                </div>
                            </TableCell>
                            <TableCell align="center">
                                <div className="flex items-center justify-center gap-1">
                                    <Eye size={14} />
                                    <span>{discussion.views_count}</span>
                                </div>
                            </TableCell>
                            <TableCell>
                                {discussion.last_reply && (
                                    <div className="text-sm">
                                        <div>{discussion.last_reply.author.name}</div>
                                        <div className="text-gray-500 text-xs">
                                            {format(new Date(discussion.last_reply.created_at), 'dd MMM yyyy', { locale: fr })}
                                        </div>
                                    </div>
                                )}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};