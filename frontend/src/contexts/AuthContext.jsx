// src/contexts/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';

// Création du contexte
const AuthContext = createContext(null);

// Hook personnalisé pour utiliser le contexte
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth doit être utilisé à l\'intérieur d\'un AuthProvider');
    }
    return context;
};

// Provider component
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        // Vérifier si un token existe dans le localStorage
        const token = localStorage.getItem('auth_token');
        if (token) {
            // Pour le moment, on crée un utilisateur factice
            // Plus tard, vous ferez un appel API pour valider le token
            setUser({
                id: 1,
                name: 'Utilisateur Test',
                email: 'test@example.com',
                role: 'student',
                avatar: null
            });
            setIsAuthenticated(true);
        }
        setLoading(false);
    }, []);

    // Fonction de connexion
    const login = async (credentials) => {
        try {
            // Simulation d'appel API
            // À remplacer par un vrai appel API plus tard
            const userData = {
                id: 1,
                name: 'Utilisateur Test',
                email: credentials.email,
                role: 'student',
                avatar: null
            };

            // Stocker le token (factice pour le moment)
            localStorage.setItem('auth_token', 'fake-jwt-token');
            localStorage.setItem('refresh_token', 'fake-refresh-token');

            setUser(userData);
            setIsAuthenticated(true);

            return userData;
        } catch (error) {
            console.error('Erreur de connexion:', error);
            throw error;
        }
    };

    // Fonction de déconnexion
    const logout = () => {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('refresh_token');
        setUser(null);
        setIsAuthenticated(false);
    };

    // Vérifier les rôles
    const hasRole = (roles) => {
        if (!user) return false;
        if (Array.isArray(roles)) {
            return roles.includes(user.role);
        }
        return user.role === roles;
    };

    // Mettre à jour les informations utilisateur
    const updateUser = (userData) => {
        setUser(prev => ({ ...prev, ...userData }));
    };

    // Valeur exposée par le contexte
    const value = {
        user,
        loading,
        isAuthenticated,
        login,
        logout,
        hasRole,
        updateUser
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading ? children : (
                <div className="flex items-center justify-center min-h-screen">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                        <p className="text-gray-600">Chargement...</p>
                    </div>
                </div>
            )}
        </AuthContext.Provider>
    );
};

export default AuthContext;