const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper function for API calls
const apiCall = async (endpoint, options = {}) => {
    const token = localStorage.getItem('token');

    const config = {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
            ...options.headers,
        },
    };

    try {
        const response = await fetch(`${API_URL}${endpoint}`, config);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Something went wrong');
        }

        return data;
    } catch (error) {
        throw error;
    }
};

// Auth API
export const authAPI = {
    signup: (userData) => apiCall('/auth/signup', {
        method: 'POST',
        body: JSON.stringify(userData),
    }),

    login: (credentials) => apiCall('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
    }),

    getMe: () => apiCall('/auth/me'),

    updateProfile: (userData) => apiCall('/auth/updateprofile', {
        method: 'PUT',
        body: JSON.stringify(userData),
    }),

    updatePassword: (passwords) => apiCall('/auth/updatepassword', {
        method: 'PUT',
        body: JSON.stringify(passwords),
    }),
};

// Projects API
export const projectsAPI = {
    getAll: () => apiCall('/projects'),

    getById: (id) => apiCall(`/projects/${id}`),

    create: (projectData) => apiCall('/projects', {
        method: 'POST',
        body: JSON.stringify(projectData),
    }),

    update: (id, projectData) => apiCall(`/projects/${id}`, {
        method: 'PUT',
        body: JSON.stringify(projectData),
    }),

    delete: (id) => apiCall(`/projects/${id}`, {
        method: 'DELETE',
    }),

    addMilestone: (id, milestoneData) => apiCall(`/projects/${id}/milestones`, {
        method: 'POST',
        body: JSON.stringify(milestoneData),
    }),
};

// Payments API
export const paymentsAPI = {
    createCheckoutSession: (paymentData) => apiCall('/payments/create-checkout-session', {
        method: 'POST',
        body: JSON.stringify(paymentData),
    }),

    getAll: () => apiCall('/payments'),

    getById: (id) => apiCall(`/payments/${id}`),
};

// Messages API
export const messagesAPI = {
    getAll: () => apiCall('/messages'),

    getByProject: (projectId) => apiCall(`/messages/project/${projectId}`),

    getById: (id) => apiCall(`/messages/${id}`),

    send: (messageData) => apiCall('/messages', {
        method: 'POST',
        body: JSON.stringify(messageData),
    }),

    markAsRead: (id) => apiCall(`/messages/${id}/read`, {
        method: 'PUT',
    }),

    delete: (id) => apiCall(`/messages/${id}`, {
        method: 'DELETE',
    }),
};

// Admin API
export const adminAPI = {
    getDashboard: () => apiCall('/admin/dashboard'),

    getUsers: () => apiCall('/admin/users'),

    getUser: (id) => apiCall(`/admin/users/${id}`),

    updateUser: (id, userData) => apiCall(`/admin/users/${id}`, {
        method: 'PUT',
        body: JSON.stringify(userData),
    }),

    deleteUser: (id) => apiCall(`/admin/users/${id}`, {
        method: 'DELETE',
    }),

    getProjects: () => apiCall('/admin/projects'),

    updateProject: (id, projectData) => apiCall(`/admin/projects/${id}`, {
        method: 'PUT',
        body: JSON.stringify(projectData),
    }),

    getPayments: () => apiCall('/admin/payments'),

    getMessages: () => apiCall('/admin/messages'),
};

// Contact form (will need backend endpoint)
export const contactAPI = {
    submit: (contactData) => apiCall('/contact/submit', {
        method: 'POST',
        body: JSON.stringify(contactData),
    }),
};

export default {
    authAPI,
    projectsAPI,
    paymentsAPI,
    messagesAPI,
    adminAPI,
    contactAPI,
};
