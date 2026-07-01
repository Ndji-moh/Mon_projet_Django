// src/components/ai/AnalysisLoader.jsx
import React from 'react';
import { Box, Typography, LinearProgress } from '@mui/material';
import { Brain, Shield, FileText, Zap, CheckCircle } from 'lucide-react';

export const AnalysisLoader = ({
    steps = [
        'Analyse du contenu...',
        'Détection des éléments sensibles...',
        'Vérification du contexte...',
        'Validation finale...'
    ],
    currentStep = 0
}) => {
    const icons = [
        <FileText size={20} className="text-blue-500" />,
        <Brain size={20} className="text-purple-500" />,
        <Shield size={20} className="text-green-500" />,
        <Zap size={20} className="text-yellow-500" />
    ];

    const progress = ((currentStep + 1) / steps.length) * 100;

    return (
        <Box className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
            <div className="flex items-center gap-3 mb-4">
                <div className="relative">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <Brain className="text-blue-600 animate-pulse" size={24} />
                    </div>
                    <div className="absolute inset-0 w-12 h-12 bg-blue-400 rounded-full animate-ping opacity-20" />
                </div>
                <div>
                    <Typography variant="h6" className="font-semibold text-blue-800">
                        Analyse par l'IA en cours
                    </Typography>
                    <Typography variant="body2" className="text-blue-600">
                        Veuillez patienter pendant que notre IA analyse votre message...
                    </Typography>
                </div>
            </div>

            <LinearProgress
                variant="determinate"
                value={progress}
                className="mb-4 rounded-full h-2"
                sx={{
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    '& .MuiLinearProgress-bar': {
                        backgroundColor: '#3b82f6'
                    }
                }}
            />

            <div className="space-y-3">
                {steps.map((step, index) => (
                    <div
                        key={index}
                        className={`flex items-center gap-3 p-2 rounded-lg transition-all duration-300 ${index === currentStep
                                ? 'bg-white shadow-sm'
                                : index < currentStep
                                    ? 'opacity-50'
                                    : 'opacity-30'
                            }`}
                    >
                        <div className="w-8 h-8 flex items-center justify-center">
                            {index < currentStep ? (
                                <CheckCircle size={20} className="text-green-500" />
                            ) : (
                                icons[index]
                            )}
                        </div>
                        <Typography
                            variant="body2"
                            className={`${index === currentStep
                                    ? 'font-semibold text-gray-800'
                                    : 'text-gray-500'
                                }`}
                        >
                            {step}
                        </Typography>
                        {index === currentStep && (
                            <div className="ml-auto flex gap-1">
                                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" />
                                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <Typography variant="caption" className="text-gray-500 mt-4 block text-center">
                Cette analyse prend généralement 2 à 5 secondes
            </Typography>
        </Box>
    );
};