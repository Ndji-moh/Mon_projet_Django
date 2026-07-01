// src/utils/constants.js
export const USER_ROLES = {
    ADMIN: 'admin',
    TEACHER: 'teacher',
    MODERATOR: 'moderator',
    STUDENT: 'student'
};

export const MODERATION_STATUS = {
    PENDING: 'pending',
    APPROVED: 'approved',
    REJECTED: 'rejected',
    FLAGGED: 'flagged'
};

export const FORUM_TYPES = {
    NEWS: 'news',
    DISCUSSION: 'discussion',
    QA: 'qa',
    GROUP: 'group'
};

export const SORT_OPTIONS = {
    RECENT: 'last_activity',
    OLDEST: 'created_date',
    MOST_REPLIES: 'replies',
    MOST_VIEWS: 'views',
    ALPHABETICAL: 'title'
};

export const ITEMS_PER_PAGE = 20;

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export const ALLOWED_FILE_TYPES = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'application/pdf',
    'text/plain',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
];

export const NOTIFICATION_TYPES = {
    NEW_REPLY: 'new_reply',
    MENTION: 'mention',
    MODERATION: 'moderation',
    LIKE: 'like',
    SYSTEM: 'system'
};

export const AI_MODERATION = {
    MIN_CONFIDENCE_SCORE: 0.7,
    AUTO_APPROVE_THRESHOLD: 0.9,
    FLAG_THRESHOLD: 0.5
};