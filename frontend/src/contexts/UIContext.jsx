// src/contexts/UIContext.jsx
import React, { createContext, useState, useContext } from 'react';

const UIContext = createContext(null);

export const UIProvider = ({ children }) => {
    const [theme, setTheme] = useState('light');
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [notifications, setNotifications] = useState([]);
    const [modals, setModals] = useState({});

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    const addNotification = (notification) => {
        const id = Date.now();
        setNotifications([...notifications, { id, ...notification }]);

        // Auto-supprimer après 5 secondes
        setTimeout(() => {
            removeNotification(id);
        }, 5000);
    };

    const removeNotification = (id) => {
        setNotifications(notifications.filter(n => n.id !== id));
    };

    const openModal = (modalName, data = {}) => {
        setModals({ ...modals, [modalName]: { isOpen: true, ...data } });
    };

    const closeModal = (modalName) => {
        setModals({ ...modals, [modalName]: { isOpen: false } });
    };

    const value = {
        theme,
        toggleTheme,
        sidebarOpen,
        toggleSidebar,
        notifications,
        addNotification,
        removeNotification,
        modals,
        openModal,
        closeModal
    };

    return (
        <UIContext.Provider value={value}>
            {children}
        </UIContext.Provider>
    );
};

export const useUI = () => {
    const context = useContext(UIContext);
    if (!context) {
        throw new Error('useUI doit être utilisé dans un UIProvider');
    }
    return context;
};