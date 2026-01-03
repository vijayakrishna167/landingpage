import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { authService } from '../api/authService';

const initialState = {
    user: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
};

export const useAuthStore = create(
    devtools(
        persist(
            (set) => ({
                ...initialState,

                login: async (credentials) => {
                    set({ isLoading: true, error: null });
                    try {
                        const response = await authService.login(credentials);
                        set({
                            user: response.user,
                            isAuthenticated: true,
                            isLoading: false
                        });
                        return response; // Return for local handling (redirects etc)
                    } catch (error) {
                        set({
                            error: error.message || 'Login failed',
                            isLoading: false
                        });
                        throw error;
                    }
                },

                logout: async () => {
                    set({ isLoading: true });
                    try {
                        await authService.logout();
                        set({ ...initialState }); // Reset to initial state
                    } catch (error) {
                        set({ error: error.message, isLoading: false });
                    }
                },

                clearError: () => set({ error: null }),
            }),
            {
                name: 'auth-storage', // unique name
                partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }), // only persist user and auth status
            }
        )
    )
);
