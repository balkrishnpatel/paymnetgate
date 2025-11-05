// Authentication Helper Functions

export const authUtils = {
  // Save auth token to localStorage
  setToken: (token) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('authToken', token);
    }
  },

  // Get auth token from localStorage
  getToken: () => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('authToken');
    }
    return null;
  },

  // Remove auth token
  removeToken: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authToken');
    }
  },

  // Save user data
  setUser: (userData) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('user', JSON.stringify(userData));
    }
  },

  // Get user data
  getUser: () => {
    if (typeof window !== 'undefined') {
      const user = localStorage.getItem('user');
      return user ? JSON.parse(user) : null;
    }
    return null;
  },

  // Remove user data
  removeUser: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('user');
    }
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!authUtils.getToken();
  },

  // Clear all auth data
  clearAuth: () => {
    authUtils.removeToken();
    authUtils.removeUser();
  },

  // Save mobile number after OTP verification
  setMobileNumber: (mobileNumber) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('mobileNumber', mobileNumber);
    }
  },

  // Get mobile number
  getMobileNumber: () => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('mobileNumber');
    }
    return null;
  },

  // Save client ID after registration
  setClientId: (clientId) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('clientId', clientId.toString());
    }
  },

  // Get client ID
  getClientId: () => {
    if (typeof window !== 'undefined') {
      const id = localStorage.getItem('clientId');
      return id ? parseInt(id) : null;
    }
    return null;
  }
};
