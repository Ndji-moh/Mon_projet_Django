// src/components/ai/ModerationAlert.jsx
import React from 'react';
import {
    Alert,
    AlertTitle,
    Box,
    Typography,
    Button,
    Chip,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Collapse
} from '@mui/material';
import {
    AlertTriangle,
    Info,
    ThumbsDown,
    ThumbsUp,
    ChevronDown,
    ChevronUp
} from 'lucide-react';

export const ModerationAlert = ({
    result,
    onAccept,
    onReject,
    onModify
}) => {
    const [showDetails, setShowDetails] = React.useState(false);

    if (!result) return null;

    const getSeverity = () => {
        switch (result.decision) {
            case 'approved': return 'success';
            case 'flagged': return 'warning';
            case 'blocked': return 'error';
            default: return 'info';
        }
    };

    const getTitle = () => {
        switch (result.decision) {
            case 'approved': return 'Contenu validé par l\'IA';
            case 'flagged': return 'Contenu en attente de modération';
            case 'blocked': return 'Contenu bloqué';
            default: return 'Analyse en cours';
        }
    };

    return (
        <Alert
            severity={getSeverity()}
            className="mt-4"
            icon={<AlertTriangle size={20} />}
        >
            <AlertTitle className="font-semibold">{getTitle()}</AlertTitle>

            <Box className="mt-2">
                <Typography variant="body2" className="mb-2">
                    {result.reason || "Notre système d'IA a analysé votre contenu."}
                </Typography>

                {/* Score de confiance */}
                <Box className="flex items-center gap-2 mb-3">
                    <Typography variant="caption" className="text-gray-600">
                        Score de confiance :
                    </Typography>
                    <Chip
                        label={`${Math.round(result.score * 100)}%`}
                        size="small"
                        color={result.score > 0.8 ? 'success' : result.score > 0.5 ? 'warning' : 'error'}
                    />
                </Box>

                {/* Tags détectés */}
                {result.flags?.length > 0 && (
                    <Box className="mb-3">
                        <Typography variant="caption" className="text-gray-600 block mb-1">
                            Éléments détectés :
                        </Typography>
                        <Box className="flex flex-wrap gap-1">
                            {result.flags.map((flag, index) => (
                                <Chip
                                    key={index}
                                    label={flag}
                                    size="small"
                                    variant="outlined"
                                    color="warning"
                                />
                            ))}
                        </Box>
                    </Box>
                )}

                {/* Bouton pour voir les détails */}
                <Button
                    size="small"
                    onClick={() => setShowDetails(!showDetails)}
                    endIcon={showDetails ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    className="mb-2"
                >
                    {showDetails ? 'Masquer' : 'Voir'} les détails
                </Button>

                <Collapse in={showDetails}>
                    <Box className="bg-gray-50 p-3 rounded-lg mt-2">
                        <Typography variant="caption" className="font-semibold block mb-2">
                            Analyse détaillée :
                        </Typography>
                        <List dense>
                            {result.details?.map((detail, index) => (
                                <ListItem key={index}>
                                    <ListItemIcon className="min-w-[30px]">
                                        {detail.isIssue ?
                                            <AlertTriangle size={14} className="text-orange-500" /> :
                                            <Info size={14} className="text-blue-500" />
                                        }
                                    </ListItemIcon>
                                    <ListItemText
                                        primary={detail.label}
                                        secondary={detail.description}
                                    />
                                </ListItem>
                            ))}
                        </List>

                        {/* Suggestions */}
                        {result.suggestions?.length > 0 && (
                            <Box className="mt-3">
                                <Typography variant="caption" className="font-semibold block mb-1">
                                    Suggestions d'amélioration :
                                </Typography>
                                <ul className="list-disc pl-4 text-xs text-gray-600">
                                    {result.suggestions.map((suggestion, index) => (
                                        <li key={index}>{suggestion}</li>
                                    ))}
                                </ul>
                            </Box>
                        )}
                    </Box>
                </Collapse>

                {/* Actions */}
                {result.decision !== 'approved' && (
                    <Box className="flex gap-2 mt-3">
                        <Button
                            size="small"
                            variant="contained"
                            color="primary"
                            startIcon={<ThumbsUp size={14} />}
                            onClick={onAccept}
                        >
                            Publier quand même
                        </Button>
                        <Button
                            size="small"
                            variant="outlined"
                            startIcon={<ThumbsDown size={14} />}
                            onClick={onReject}
                        >
                            Annuler
                        </Button>
                        <Button
                            size="small"
                            variant="outlined"
                            color="secondary"
                            onClick={onModify}
                        >
                            Modifier
                        </Button>
                    </Box>
                )}
            </Box>
        </Alert>
    );
};