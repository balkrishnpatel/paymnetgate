// const API_CONFIG = {
//   BASE_URL: 'http://localhost:8080/minipayment/gateway',
//   TIMEOUT: 30000,
//   HEADERS: {
//     'Content-Type': 'application/json',
//   }
// };

// // All API Endpoints
// export const API_ENDPOINTS = {
//   // Authentication Endpoints
//   AUTH: {
//     SEND_OTP: '/register/send-otp',
//     VERIFY_OTP: '/register/verify-otp',
//     LOGIN: '/login',
//     LOGOUT: '/logout',
//   },
  
//   // Client Details Endpoints
//   CLIENT: {
//     ADD_DETAILS: '/client-details/add',
//     UPDATE_DETAILS: '/client-details/update',
//     GET_DETAILS: '/client-details/get',
//     DELETE_DETAILS: '/client-details/delete',
//   },
  
//   // Dashboard Endpoints (if needed in future)
//   DASHBOARD: {
//     GET_STATS: '/dashboard/stats',
//     GET_TRANSACTIONS: '/dashboard/transactions',
//   },
  
//   // Profile Endpoints (if needed in future)
//   PROFILE: {
//     GET_PROFILE: '/profile/get',
//     UPDATE_PROFILE: '/profile/update',
//   }
// };

// export default API_CONFIG;



const API_CONFIG = {
  BASE_URL: 'http://localhost:8080/minipayment/gateway',
  TIMEOUT: 30000,
  HEADERS: {
    'Content-Type': 'application/json',
  },
  // CRITICAL: Credentials configuration
  CREDENTIALS: 'include', // Cookies aur authentication headers bhejne ke liye
};

// All API Endpoints
export const API_ENDPOINTS = {
  // Authentication Endpoints
  AUTH: {
    SEND_OTP: '/register/send-otp',
    VERIFY_OTP: '/register/verify-otp',
    LOGIN: '/login',
    LOGOUT: '/logout',
  },
  
  // Client Details Endpoints
  CLIENT: {
    ADD_DETAILS: '/client-details/add',
    UPDATE_DETAILS: '/client-details/update',
    GET_DETAILS: '/client-details/get',
    DELETE_DETAILS: '/client-details/delete',
  },
  
  // Dashboard Endpoints (if needed in future)
  DASHBOARD: {
    GET_STATS: '/dashboard/stats',
    GET_TRANSACTIONS: '/dashboard/transactions',
  },
  
  // Profile Endpoints (if needed in future)
  PROFILE: {
    GET_PROFILE: '/profile/get',
    UPDATE_PROFILE: '/profile/update',
  }
};

export default API_CONFIG;