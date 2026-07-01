// src/components/discussion/DiscussionFilters.jsx
import React, { useState } from 'react';
import {
    Box,
    TextField,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    Chip,
    IconButton,
    InputAdornment
} from '@mui/material';
import { Search, X, Filter } from 'lucide-react';

export const DiscussionFilters = ({ onFilterChange }) => {
    const [filters, setFilters] = useState({
        search: '',
        status: 'all',
        sortBy: 'last_activity',
        author: ''
    });

    const handleFilterChange = (key, value) => {
        const newFilters = { ...filters, [key]: value };
        setFilters(newFilters);
        onFilterChange?.(newFilters);
    };

    const clearFilters = () => {
        const defaultFilters = {
            search: '',
            status: 'all',
            sortBy: 'last_activity',
            author: ''
        };
        setFilters(defaultFilters);
        onFilterChange?.(defaultFilters);
    };

    return (
        <Box className="flex flex-wrap gap-3 mb-6 p-4 bg-white rounded-lg border">
            <TextField
                size="small"
                placeholder="Rechercher une discussion..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                className="flex-1 min-w-[200px]"
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <Search size={18} className="text-gray-400" />
                        </InputAdornment>
                    ),
                    endAdornment: filters.search && (
                        <InputAdornment position="end">
                            <IconButton size="small" onClick={() => handleFilterChange('search', '')}>
                                <X size={16} />
                            </IconButton>
                        </InputAdornment>
                    )
                }}
            />

            <FormControl size="small" className="min-w-[150px]">
                <InputLabel>Statut</InputLabel>
                <Select
                    value={filters.status}
                    onChange={(e) => handleFilterChange('status', e.target.value)}
                    label="Statut"
                >
                    <MenuItem value="all">Tous</MenuItem>
                    <MenuItem value="published">Publiés</MenuItem>
                    <MenuItem value="pending">En attente</MenuItem>
                    <MenuItem value="flagged">Signalés</MenuItem>
                    <MenuItem value="locked">Verrouillés</MenuItem>
                </Select>
            </FormControl>

            <FormControl size="small" className="min-w-[150px]">
                <InputLabel>Trier par</InputLabel>
                <Select
                    value={filters.sortBy}
                    onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                    label="Trier par"
                >
                    <MenuItem value="last_activity">Dernière activité</MenuItem>
                    <MenuItem value="created_date">Date de création</MenuItem>
                    <MenuItem value="replies">Nombre de réponses</MenuItem>
                    <MenuItem value="views">Nombre de vues</MenuItem>
                    <MenuItem value="title">Titre</MenuItem>
                </Select>
            </FormControl>

            {(filters.search || filters.status !== 'all') && (
                <Chip
                    icon={<Filter size={14} />}
                    label="Effacer les filtres"
                    onDelete={clearFilters}
                    variant="outlined"
                    size="small"
                    className="self-center"
                />
            )}
        </Box>
    );
};