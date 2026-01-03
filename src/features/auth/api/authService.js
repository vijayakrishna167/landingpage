import api from '../../../lib/axios';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const authService = {
    login: async (credentials) => {
        // START: Mock Implementation - Remove in production
        await delay(1500); // Simulate network latency
        if (credentials.email === 'demo@example.com' && credentials.password === 'password') {
            return {
                user: {
                    id: '1',
                    name: 'Demo User',
                    email: 'demo@example.com',
                    role: 'admin',
                },
                token: 'mock-jwt-token-xyz-123',
            };
        }
        throw new Error('Invalid email or password');
        // END: Mock Implementation

        // Real implementation would look like:
        // return api.post('/auth/login', credentials);
    },

    logout: async () => {
        // return api.post('/auth/logout');
        await delay(500);
    },

    getCurrentUser: async () => {
        // return api.get('/auth/me');
        return null;
    }
};
