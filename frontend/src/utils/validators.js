// src/utils/validators.js
export const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

export const validatePassword = (password) => {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    const errors = [];

    if (password.length < minLength) {
        errors.push(`Minimum ${minLength} caractères`);
    }
    if (!hasUpperCase) errors.push('Une majuscule');
    if (!hasLowerCase) errors.push('Une minuscule');
    if (!hasNumber) errors.push('Un chiffre');
    if (!hasSpecialChar) errors.push('Un caractère spécial');

    return {
        isValid: errors.length === 0,
        errors
    };
};

export const validatePostContent = (content) => {
    const errors = [];

    if (!content || content.trim().length < 10) {
        errors.push('Le message doit contenir au moins 10 caractères');
    }

    if (content && content.length > 10000) {
        errors.push('Le message ne doit pas dépasser 10000 caractères');
    }

    return {
        isValid: errors.length === 0,
        errors
    };
};

export const validateTitle = (title) => {
    const errors = [];

    if (!title || title.trim().length < 5) {
        errors.push('Le titre doit contenir au moins 5 caractères');
    }

    if (title && title.length > 200) {
        errors.push('Le titre ne doit pas dépasser 200 caractères');
    }

    return {
        isValid: errors.length === 0,
        errors
    };
};