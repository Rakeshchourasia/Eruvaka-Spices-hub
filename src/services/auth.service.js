import * as authApi from '../api/auth.api';

export const authService = {
  login: async (credentials) => {
    try {
      const response = await authApi.login(credentials);
      // Backend returns { success, message, data: { token, user } }
      return response.data.data; // returns { token, user }
    } catch (error) {
      throw error.response?.data?.message || 'Login failed';
    }
  },
  
  register: async (userData) => {
    try {
      const response = await authApi.register(userData);
      return response.data.data;
    } catch (error) {
      throw error.response?.data?.message || 'Registration failed';
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
};