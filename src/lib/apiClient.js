import { API_CONFIG } from '@/utils/auth'

class ApiClient {
  constructor(baseURL) {
    this.baseURL = baseURL
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`
    
    // const config = {
    //   ...options,
    //   headers: {
    //     ...API_CONFIG.HEADERS,
    //     ...options.headers
    //   }
    // }

        const config = {
      ...options,
      credentials: 'include', //CRITICAL: Cookies bhejne ke liye
      headers: {
        ...API_CONFIG.HEADERS,
        ...options.headers
      }
    }

    try {
      const response = await fetch(url, config)
      const data = await response.json()

      if (!data.success) {
        throw new Error(data.message || 'API request failed')
      }

      return {
        success: true,
        data: data.result,
        message: data.message,
        statusCode: data.statusCode
      }
    } catch (error) {
      return {
        success: false,
        error: error.message,
        message: error.message
      }
    }
  }

  post(endpoint, data, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'POST',
      body: JSON.stringify(data)
    })
  }

  // New method for FormData (file upload)
  postFormData(endpoint, formData, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'POST',
      body: formData,
      headers: {
        // Don't set Content-Type for FormData, browser will set it automatically
        ...options.headers
      }
    })
  }

  get(endpoint, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'GET'
    })
  }
}

export const apiClient = new ApiClient(API_CONFIG.BASE_URL)





















// import { API_CONFIG } from '@/config/api.config'

// class ApiClient {
//   constructor(baseURL) {
//     this.baseURL = baseURL
//   }

//   async request(endpoint, options = {}) {
//     const url = `${this.baseURL}${endpoint}`
    
//     const config = {
//       ...options,
//       credentials: 'include', //CRITICAL: Cookies bhejne ke liye
//       headers: {
//         ...API_CONFIG.HEADERS,
//         ...options.headers
//       }
//     }

//     const bodyData = options.body ? JSON.parse(options.body) : null
    
//     console.log('API REQUEST:', {
//       url,
//       method: config.method,
//       credentials: config.credentials,
//       headers: config.headers,
//       body: bodyData
//     })

//     try {
//       const response = await fetch(url, config)
      
//       // Log current cookies after request
//       console.log('🍪 Current Browser Cookies:', document.cookie)
      
//       let data
//       try {
//         data = await response.json()
//       } catch (e) {
//         throw new Error(`Server returned non-JSON response: ${response.statusText}`)
//       }

//       console.log('🟢 API RESPONSE:', {
//         status: response.status,
//         success: data.success,
//         message: data.message,
//         data: data
//       })

//       if (!response.ok || data.success === false) {
//         const errorMsg = data.message || data.error || `HTTP ${response.status}`
//         console.error('🔴 API ERROR:', errorMsg)
//         throw new Error(errorMsg)
//       }

//       return {
//         success: true,
//         data: data.result,
//         message: data.message,
//         statusCode: data.statusCode
//       }
//     } catch (error) {
//       console.error('REQUEST FAILED:', error.message)
//       return {
//         success: false,
//         error: error.message,
//         message: error.message
//       }
//     }
//   }

//   post(endpoint, data, options = {}) {
//     return this.request(endpoint, {
//       ...options,
//       method: 'POST',
//       body: JSON.stringify(data)
//     })
//   }

//   get(endpoint, options = {}) {
//     return this.request(endpoint, {
//       ...options,
//       method: 'GET'
//     })
//   }
// }

// export const apiClient = new ApiClient(API_CONFIG.BASE_URL)
