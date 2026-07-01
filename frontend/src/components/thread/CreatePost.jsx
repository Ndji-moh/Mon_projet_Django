// src/components/thread/CreatePost.jsx
import React, { useState } from 'react';
import {
    Box,
    TextField,
    Button,
    Typography,
    LinearProgress,
    Alert,
    AlertTitle,
    CircularProgress,
    Paper
} from '@mui/material';
import { Send } from 'lucide-react';

export const CreatePost = ({
    threadId = null,
    isReply = false,
    onPostCreated,
    placeholder = "Écrivez votre message..."
}) => {
    const [content, setContent] = useState('');
    const [title, setTitle] = useState('');
    const [analyzing, setAnalyzing] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [moderationResult, setModerationResult] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!content.trim()) return;

        // Simuler l'analyse IA
        setAnalyzing(true);

        try {
            // Simulation d'un délai d'analyse
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Simulation d'un résultat positif
            const result = {
                decision: 'approved',
                score: 0.95,
                reason: 'Contenu approprié'
            };

            setModerationResult(result);

            if (result.decision === 'approved') {
                // Publier le message
                setSubmitting(true);

                // Appeler la fonction de callback
                onPostCreated?.({
                    content,
                    title: !isReply ? title : null,
                    thread_id: threadId
                });

                // Réinitialiser le formulaire
                setContent('');
                setTitle('');
                setModerationResult(null);
            }
        } catch (error) {
            console.error('Erreur:', error);
        } finally {
            setAnalyzing(false);
            setSubmitting(false);
        }
    };

    return (
        <Paper
            elevation={0}
            className="border border-gray-200 rounded-xl p-6"
        >
            <form onSubmit={handleSubmit}>
                {!isReply && (
                    <TextField
                        fullWidth
                        label="Titre de la discussion"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        className="mb-4"
                        placeholder="Un titre clair et descriptif..."
                        disabled={analyzing}
                    />
                )}

                <TextField
                    fullWidth
                    multiline
                    rows={6}
                    label={isReply ? "Votre réponse" : "Votre message"}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    required
                    placeholder={placeholder}
                    disabled={analyzing}
                    className="mb-4"
                />

                {/* Affichage du résultat de modération */}
                {moderationResult && (
                    <Alert
                        severity={moderationResult.decision === 'approved' ? 'success' : 'warning'}
                        className="mb-4"
                    >
                        <AlertTitle>
                            {moderationResult.decision === 'approved' ? '✅ Message approuvé' : '⚠️ En attente'}
                        </AlertTitle>
                        {moderationResult.reason}
                    </Alert>
                )}

                {/* Actions */}
                <Box className="flex items-center justify-between mt-4">
                    <Typography variant="body2" className="text-gray-600">
                        {analyzing ? '🤖 Analyse par l\'IA en cours...' : '✍️ Prêt à publier'}
                    </Typography>

                    <Box className="flex gap-2">
                        <Button
                            variant="outlined"
                            onClick={() => {
                                setContent('');
                                setTitle('');
                                setModerationResult(null);
                            }}
                            disabled={analyzing || submitting}
                        >
                            Annuler
                        </Button>
                        <Button
                            type="submit"
                            variant="contained"
                            disabled={!content.trim() || analyzing || submitting}
                            startIcon={
                                analyzing ? (
                                    <CircularProgress size={16} color="inherit" />
                                ) : (
                                    <Send size={16} />
                                )
                            }
                        >
                            {analyzing ? 'Analyse...' : isReply ? 'Répondre' : 'Publier'}
                        </Button>
                    </Box>
                </Box>

                {/* Barre de progression */}
                {analyzing && (
                    <Box className="mt-4">
                        <LinearProgress />
                    </Box>
                )}
            </form>
        </Paper>
    );
};