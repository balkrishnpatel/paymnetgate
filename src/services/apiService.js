// import API_CONFIG, { API_ENDPOINTS } from './api';

// class ApiService {
//   constructor() {
//     this.baseURL = API_CONFIG.BASE_URL;
//     this.timeout = API_CONFIG.TIMEOUT;
//   }

//   // Generic request handler with timeout
//   async request(url, options = {}) {
//     const controller = new AbortController();
//     const timeoutId = setTimeout(() => controller.abort(), this.timeout);

//     try {
//       const response = await fetch(`${this.baseURL}${url}`, {
//         ...options,
//         signal: controller.signal,
//       });

//       clearTimeout(timeoutId);

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       return await response.json();
//     } catch (error) {
//       clearTimeout(timeoutId);
//       if (error.name === 'AbortError') {
//         throw new Error('Request timeout');
//       }
//       throw error;
//     }
//   }

//   // GET method
//   async get(endpoint, params = {}) {
//     const queryString = new URLSearchParams(params).toString();
//     const url = queryString ? `${endpoint}?${queryString}` : endpoint;
    
//     return this.request(url, {
//       method: 'GET',
//       headers: API_CONFIG.HEADERS,
//     });
//   }

//   // POST method (JSON)
//   async post(endpoint, data = {}) {
//     return this.request(endpoint, {
//       method: 'POST',
//       headers: API_CONFIG.HEADERS,
//       body: JSON.stringify(data),
//     });
//   }

//   // POST method (FormData for file uploads)
//   async postFormData(endpoint, formData) {
//     return this.request(endpoint, {
//       method: 'POST',
//       body: formData,
//       // Don't set Content-Type header for FormData
//     });
//   }

//   // PUT method
//   async put(endpoint, data = {}) {
//     return this.request(endpoint, {
//       method: 'PUT',
//       headers: API_CONFIG.HEADERS,
//       body: JSON.stringify(data),
//     });
//   }

//   // DELETE method
//   async delete(endpoint, data = {}) {
//     return this.request(endpoint, {
//       method: 'DELETE',
//       headers: API_CONFIG.HEADERS,
//       body: JSON.stringify(data),
//     });
//   }

//   // ==================== Authentication APIs ====================
  
//   // Send OTP to mobile number
//   async sendOtp(mobileNumber) {
//     try {
//       const response = await this.post(API_ENDPOINTS.AUTH.SEND_OTP, {
//         mobileNumber
//       });
//       return {
//         success: response.success,
//         data: response.result,
//         message: response.message
//       };
//     } catch (error) {
//       return {
//         success: false,
//         message: error.message || 'Failed to send OTP'
//       };
//     }
//   }

//   // Verify OTP
//   async verifyOtp(mobileNumber, otp) {
//     try {
//       const response = await this.post(API_ENDPOINTS.AUTH.VERIFY_OTP, {
//         mobileNumber,
//         otp
//       });
//       return {
//         success: response.success,
//         data: response.result,
//         message: response.message
//       };
//     } catch (error) {
//       return {
//         success: false,
//         message: error.message || 'Failed to verify OTP'
//       };
//     }
//   }

//   // ==================== Client Details APIs ====================
  
//   // Add Client Details (Step 2 & 3)
//   async addClientDetails(clientData) {
//     try {
//       const formData = new FormData();
      
//       // Add text fields
//       formData.append('mobileId', clientData.mobileId);
//       formData.append('fullName', clientData.fullName);
//       formData.append('emailAddress', clientData.emailAddress);
//       formData.append('businessName', clientData.businessName);
//       formData.append('aadhaarCardNumber', clientData.aadhaarCardNumber);
//       formData.append('panCardNumber', clientData.panCardNumber);
      
//       // GST is optional
//       if (clientData.gstNumber) {
//         formData.append('gstNumber', clientData.gstNumber);
//       }
      
//       // Add file fields
//       if (clientData.aadhaarCardImage) {
//         formData.append('aadhaarCardImage', clientData.aadhaarCardImage);
//       }
      
//       if (clientData.panCardImage) {
//         formData.append('panCardImage', clientData.panCardImage);
//       }

//       const response = await this.postFormData(
//         API_ENDPOINTS.CLIENT.ADD_DETAILS,
//         formData
//       );
      
//       return {
//         success: response.success,
//         data: response.result,
//         message: response.message
//       };
//     } catch (error) {
//       return {
//         success: false,
//         message: error.message || 'Failed to add client details'
//       };
//     }
//   }

//   // Update Client Details
//   async updateClientDetails(clientData) {
//     try {
//       const formData = new FormData();
      
//       formData.append('clientId', clientData.clientId);
//       formData.append('fullName', clientData.fullName);
//       formData.append('emailAddress', clientData.emailAddress);
//       formData.append('businessName', clientData.businessName);
//       formData.append('aadhaarCardNumber', clientData.aadhaarCardNumber);
//       formData.append('panCardNumber', clientData.panCardNumber);
      
//       if (clientData.gstNumber) {
//         formData.append('gstNumber', clientData.gstNumber);
//       }
      
//       if (clientData.aadhaarCardImage) {
//         formData.append('aadhaarCardImage', clientData.aadhaarCardImage);
//       }
      
//       if (clientData.panCardImage) {
//         formData.append('panCardImage', clientData.panCardImage);
//       }

//       const response = await this.postFormData(
//         API_ENDPOINTS.CLIENT.UPDATE_DETAILS,
//         formData
//       );
      
//       return {
//         success: response.success,
//         data: response.result,
//         message: response.message
//       };
//     } catch (error) {
//       return {
//         success: false,
//         message: error.message || 'Failed to update client details'
//       };
//     }
//   }

//   // Get Client Details
//   async getClientDetails(clientId) {
//     try {
//       const response = await this.get(API_ENDPOINTS.CLIENT.GET_DETAILS, {
//         clientId
//       });
//       return {
//         success: response.success,
//         data: response.result,
//         message: response.message
//       };
//     } catch (error) {
//       return {
//         success: false,
//         message: error.message || 'Failed to get client details'
//       };
//     }
//   }

//   // ==================== Dashboard APIs (Future Use) ====================
  
//   async getDashboardStats() {
//     try {
//       const response = await this.get(API_ENDPOINTS.DASHBOARD.GET_STATS);
//       return {
//         success: response.success,
//         data: response.result,
//         message: response.message
//       };
//     } catch (error) {
//       return {
//         success: false,
//         message: error.message || 'Failed to get dashboard stats'
//       };
//     }
//   }

//   async getTransactions(params = {}) {
//     try {
//       const response = await this.get(
//         API_ENDPOINTS.DASHBOARD.GET_TRANSACTIONS,
//         params
//       );
//       return {
//         success: response.success,
//         data: response.result,
//         message: response.message
//       };
//     } catch (error) {
//       return {
//         success: false,
//         message: error.message || 'Failed to get transactions'
//       };
//     }
//   }
// }

// // Export singleton instance
// const apiService = new ApiService();
// export default apiService;

import API_CONFIG, { API_ENDPOINTS } from './api';

class ApiService {
  constructor() {
    this.baseURL = API_CONFIG.BASE_URL;
    this.timeout = API_CONFIG.TIMEOUT;
  }

  // Generic request handler with timeout and credentials
  async request(url, options = {}) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(`${this.baseURL}${url}`, {
        ...options,
        credentials: API_CONFIG.CREDENTIALS, // CRITICAL: Cookies bhejne ke liye
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      clearTimeout(timeoutId);
      if (error.name === 'AbortError') {
        throw new Error('Request timeout');
      }
      throw error;
    }
  }

  // GET method
  async get(endpoint, params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const url = queryString ? `${endpoint}?${queryString}` : endpoint;
    
    return this.request(url, {
      method: 'GET',
      headers: API_CONFIG.HEADERS,
    });
  }

  // POST method (JSON)
  async post(endpoint, data = {}) {
    return this.request(endpoint, {
      method: 'POST',
      headers: API_CONFIG.HEADERS,
      body: JSON.stringify(data),
    });
  }

  // POST method (FormData for file uploads)
  async postFormData(endpoint, formData) {
    return this.request(endpoint, {
      method: 'POST',
      body: formData,
      // Don't set Content-Type header for FormData - browser will set it automatically with boundary
    });
  }

  // PUT method
  async put(endpoint, data = {}) {
    return this.request(endpoint, {
      method: 'PUT',
      headers: API_CONFIG.HEADERS,
      body: JSON.stringify(data),
    });
  }

  // DELETE method
  async delete(endpoint, data = {}) {
    return this.request(endpoint, {
      method: 'DELETE',
      headers: API_CONFIG.HEADERS,
      body: JSON.stringify(data),
    });
  }

  // PATCH method
  async patch(endpoint, data = {}) {
    return this.request(endpoint, {
      method: 'PATCH',
      headers: API_CONFIG.HEADERS,
      body: JSON.stringify(data),
    });
  }

  // ==================== Authentication APIs ====================
  
  // Send OTP to mobile number
  async sendOtp(mobileNumber) {
    try {
      const response = await this.post(API_ENDPOINTS.AUTH.SEND_OTP, {
        mobileNumber
      });
      return {
        success: response.success,
        data: response.result,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Failed to send OTP'
      };
    }
  }

  // Verify OTP
  async verifyOtp(mobileNumber, otp) {
    try {
      const response = await this.post(API_ENDPOINTS.AUTH.VERIFY_OTP, {
        mobileNumber,
        otp
      });
      return {
        success: response.success,
        data: response.result,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Failed to verify OTP'
      };
    }
  }

  // Login (if you have login endpoint)
  async login(credentials) {
    try {
      const response = await this.post(API_ENDPOINTS.AUTH.LOGIN, credentials);
      return {
        success: response.success,
        data: response.result,
        message: response.message,
        token: response.token // If backend sends token
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Login failed'
      };
    }
  }

  // Logout
  async logout() {
    try {
      const response = await this.post(API_ENDPOINTS.AUTH.LOGOUT);
      return {
        success: response.success,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Logout failed'
      };
    }
  }

  // ==================== Client Details APIs ====================
  
  // Add Client Details (Step 2 & 3)
  async addClientDetails(clientData) {
    try {
      const formData = new FormData();
      
      // Add text fields
      formData.append('mobileId', clientData.mobileId);
      formData.append('fullName', clientData.fullName);
      formData.append('emailAddress', clientData.emailAddress);
      formData.append('businessName', clientData.businessName);
      formData.append('aadhaarCardNumber', clientData.aadhaarCardNumber);
      formData.append('panCardNumber', clientData.panCardNumber);
      
      // GST is optional
      if (clientData.gstNumber) {
        formData.append('gstNumber', clientData.gstNumber);
      }
      
      // Add file fields
      if (clientData.aadhaarCardImage) {
        formData.append('aadhaarCardImage', clientData.aadhaarCardImage);
      }
      
      if (clientData.panCardImage) {
        formData.append('panCardImage', clientData.panCardImage);
      }

      // Bank details (if you want to add in future)
      if (clientData.accountNumber) {
        formData.append('accountNumber', clientData.accountNumber);
      }
      if (clientData.ifscCode) {
        formData.append('ifscCode', clientData.ifscCode);
      }
      if (clientData.bankName) {
        formData.append('bankName', clientData.bankName);
      }

      const response = await this.postFormData(
        API_ENDPOINTS.CLIENT.ADD_DETAILS,
        formData
      );
      
      return {
        success: response.success,
        data: response.result,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Failed to add client details'
      };
    }
  }

  // Update Client Details
  async updateClientDetails(clientData) {
    try {
      const formData = new FormData();
      
      formData.append('clientId', clientData.clientId);
      formData.append('fullName', clientData.fullName);
      formData.append('emailAddress', clientData.emailAddress);
      formData.append('businessName', clientData.businessName);
      formData.append('aadhaarCardNumber', clientData.aadhaarCardNumber);
      formData.append('panCardNumber', clientData.panCardNumber);
      
      if (clientData.gstNumber) {
        formData.append('gstNumber', clientData.gstNumber);
      }
      
      if (clientData.aadhaarCardImage) {
        formData.append('aadhaarCardImage', clientData.aadhaarCardImage);
      }
      
      if (clientData.panCardImage) {
        formData.append('panCardImage', clientData.panCardImage);
      }

      const response = await this.postFormData(
        API_ENDPOINTS.CLIENT.UPDATE_DETAILS,
        formData
      );
      
      return {
        success: response.success,
        data: response.result,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Failed to update client details'
      };
    }
  }

  // Get Client Details
  async getClientDetails(clientId) {
    try {
      const response = await this.get(API_ENDPOINTS.CLIENT.GET_DETAILS, {
        clientId
      });
      return {
        success: response.success,
        data: response.result,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Failed to get client details'
      };
    }
  }

  // Delete Client Details
  async deleteClientDetails(clientId) {
    try {
      const response = await this.delete(API_ENDPOINTS.CLIENT.DELETE_DETAILS, {
        clientId
      });
      return {
        success: response.success,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Failed to delete client details'
      };
    }
  }

  // ==================== Dashboard APIs (Future Use) ====================
  
  async getDashboardStats() {
    try {
      const response = await this.get(API_ENDPOINTS.DASHBOARD.GET_STATS);
      return {
        success: response.success,
        data: response.result,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Failed to get dashboard stats'
      };
    }
  }

  async getTransactions(params = {}) {
    try {
      const response = await this.get(
        API_ENDPOINTS.DASHBOARD.GET_TRANSACTIONS,
        params
      );
      return {
        success: response.success,
        data: response.result,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Failed to get transactions'
      };
    }
  }

  // ==================== Profile APIs (Future Use) ====================
  
  async getProfile() {
    try {
      const response = await this.get(API_ENDPOINTS.PROFILE.GET_PROFILE);
      return {
        success: response.success,
        data: response.result,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Failed to get profile'
      };
    }
  }

  async updateProfile(profileData) {
    try {
      const response = await this.put(
        API_ENDPOINTS.PROFILE.UPDATE_PROFILE,
        profileData
      );
      return {
        success: response.success,
        data: response.result,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Failed to update profile'
      };
    }
  }
}

// Export singleton instance
const apiService = new ApiService();
export default apiService;
