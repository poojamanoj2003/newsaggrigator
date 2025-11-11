import api, { API_ENDPOINTS } from './axiosConfig'

export const authAPI = {
  // User login
  login: async (credentials) => {
    const response = await api.post(API_ENDPOINTS.AUTH.LOGIN, credentials)
    return response
  },

  // User registration
  register: async (userData) => {
    const response = await api.post(API_ENDPOINTS.AUTH.REGISTER, userData)
    return response
  },

  // User logout
  logout: async () => {
    const response = await api.post(API_ENDPOINTS.AUTH.LOGOUT)
    return response
  },

  // Get current user profile
  getCurrentUser: async () => {
    const response = await api.get(API_ENDPOINTS.AUTH.ME)
    return response
  },

  // Update user profile
  updateProfile: async (profileData) => {
    const response = await api.put(API_ENDPOINTS.AUTH.UPDATE_PROFILE, profileData)
    return response
  },

  // Change password
  changePassword: async (passwordData) => {
    const response = await api.put(API_ENDPOINTS.AUTH.CHANGE_PASSWORD, passwordData)
    return response
  },

  // Refresh JWT token
  refreshToken: async () => {
    const response = await api.post(API_ENDPOINTS.AUTH.REFRESH_TOKEN)
    return response
  },

  // Verify email (if implemented)
  verifyEmail: async (token) => {
    const response = await api.post(`/v1/auth/verify-email`, { token })
    return response
  },

  // Request password reset
  requestPasswordReset: async (email) => {
    const response = await api.post(`/v1/auth/forgot-password`, { email })
    return response
  },

  // Reset password with token
  resetPassword: async (token, newPassword) => {
    const response = await api.post(`/v1/auth/reset-password`, { token, newPassword })
    return response
  },

  // Check if username is available
  checkUsernameAvailability: async (username) => {
    const response = await api.get(`/v1/auth/check-username?username=${username}`)
    return response
  },

  // Check if email is available
  checkEmailAvailability: async (email) => {
    const response = await api.get(`/v1/auth/check-email?email=${email}`)
    return response
  },

  // Get user statistics
  getUserStats: async () => {
    const response = await api.get(`/v1/auth/stats`)
    return response
  },

  // Update user preferences
  updatePreferences: async (preferences) => {
    const response = await api.put(`/v1/auth/preferences`, preferences)
    return response
  },

  // Get user activity
  getUserActivity: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`/v1/auth/activity?${queryString}`)
    return response
  },

  // Delete user account
  deleteAccount: async (password) => {
    const response = await api.delete(`/v1/auth/account`, { data: { password } })
    return response
  },

  // Export user data
  exportUserData: async () => {
    const response = await api.get(`/v1/auth/export`, {
      responseType: 'blob'
    })
    return response
  },

  // Get user sessions
  getUserSessions: async () => {
    const response = await api.get(`/v1/auth/sessions`)
    return response
  },

  // Revoke user session
  revokeSession: async (sessionId) => {
    const response = await api.delete(`/v1/auth/sessions/${sessionId}`)
    return response
  },

  // Revoke all user sessions
  revokeAllSessions: async () => {
    const response = await api.delete(`/v1/auth/sessions`)
    return response
  },

  // Enable two-factor authentication
  enable2FA: async () => {
    const response = await api.post(`/v1/auth/2fa/enable`)
    return response
  },

  // Disable two-factor authentication
  disable2FA: async (password) => {
    const response = await api.post(`/v1/auth/2fa/disable`, { password })
    return response
  },

  // Verify two-factor authentication
  verify2FA: async (code) => {
    const response = await api.post(`/v1/auth/2fa/verify`, { code })
    return response
  },

  // Get backup codes for 2FA
  getBackupCodes: async () => {
    const response = await api.get(`/v1/auth/2fa/backup-codes`)
    return response
  },

  // Generate new backup codes
  generateBackupCodes: async () => {
    const response = await api.post(`/v1/auth/2fa/backup-codes`)
    return response
  },

  // Link social account
  linkSocialAccount: async (provider, code) => {
    const response = await api.post(`/v1/auth/social/link`, { provider, code })
    return response
  },

  // Unlink social account
  unlinkSocialAccount: async (provider) => {
    const response = await api.delete(`/v1/auth/social/unlink/${provider}`)
    return response
  },

  // Get linked social accounts
  getLinkedSocialAccounts: async () => {
    const response = await api.get(`/v1/auth/social/accounts`)
    return response
  },

  // Login with social account
  socialLogin: async (provider, code) => {
    const response = await api.post(`/v1/auth/social/login`, { provider, code })
    return response
  },

  // Get user notifications preferences
  getNotificationPreferences: async () => {
    const response = await api.get(`/v1/auth/notifications/preferences`)
    return response
  },

  // Update user notifications preferences
  updateNotificationPreferences: async (preferences) => {
    const response = await api.put(`/v1/auth/notifications/preferences`, preferences)
    return response
  },

  // Get user privacy settings
  getPrivacySettings: async () => {
    const response = await api.get(`/v1/auth/privacy/settings`)
    return response
  },

  // Update user privacy settings
  updatePrivacySettings: async (settings) => {
    const response = await api.put(`/v1/auth/privacy/settings`, settings)
    return response
  },

  // Get user security log
  getSecurityLog: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`/v1/auth/security/log?${queryString}`)
    return response
  },

  // Get user reputation history
  getReputationHistory: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`/v1/auth/reputation/history?${queryString}`)
    return response
  },

  // Get user achievements
  getAchievements: async () => {
    const response = await api.get(`/v1/auth/achievements`)
    return response
  },

  // Get user badges
  getBadges: async () => {
    const response = await api.get(`/v1/auth/badges`)
    return response
  },

  // Get user leaderboard position
  getLeaderboardPosition: async () => {
    const response = await api.get(`/v1/auth/leaderboard/position`)
    return response
  },

  // Get user contribution stats
  getContributionStats: async () => {
    const response = await api.get(`/v1/auth/contributions/stats`)
    return response
  },

  // Get user moderation history
  getModerationHistory: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`/v1/auth/moderation/history?${queryString}`)
    return response
  },

  // Get user subscription status
  getSubscriptionStatus: async () => {
    const response = await api.get(`/v1/auth/subscription/status`)
    return response
  },

  // Get user API keys
  getAPIKeys: async () => {
    const response = await api.get(`/v1/auth/api/keys`)
    return response
  },

  // Create new API key
  createAPIKey: async (keyData) => {
    const response = await api.post(`/v1/auth/api/keys`, keyData)
    return response
  },

  // Delete API key
  deleteAPIKey: async (keyId) => {
    const response = await api.delete(`/v1/auth/api/keys/${keyId}`)
    return response
  },

  // Get user webhook endpoints
  getWebhookEndpoints: async () => {
    const response = await api.get(`/v1/auth/webhooks`)
    return response
  },

  // Create webhook endpoint
  createWebhookEndpoint: async (webhookData) => {
    const response = await api.post(`/v1/auth/webhooks`, webhookData)
    return response
  },

  // Delete webhook endpoint
  deleteWebhookEndpoint: async (webhookId) => {
    const response = await api.delete(`/v1/auth/webhooks/${webhookId}`)
    return response
  },

  // Test webhook endpoint
  testWebhookEndpoint: async (webhookId) => {
    const response = await api.post(`/v1/auth/webhooks/${webhookId}/test`)
    return response
  },

  // Get user audit log
  getAuditLog: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`/v1/auth/audit/log?${queryString}`)
    return response
  },

  // Get user data usage
  getDataUsage: async () => {
    const response = await api.get(`/v1/auth/data/usage`)
    return response
  },

  // Get user rate limits
  getRateLimits: async () => {
    const response = await api.get(`/v1/auth/rate-limits`)
    return response
  },

  // Get user billing information
  getBillingInfo: async () => {
    const response = await api.get(`/v1/auth/billing/info`)
    return response
  },

  // Update billing information
  updateBillingInfo: async (billingData) => {
    const response = await api.put(`/v1/auth/billing/info`, billingData)
    return response
  },

  // Get user payment methods
  getPaymentMethods: async () => {
    const response = await api.get(`/v1/auth/billing/payment-methods`)
    return response
  },

  // Add payment method
  addPaymentMethod: async (paymentData) => {
    const response = await api.post(`/v1/auth/billing/payment-methods`, paymentData)
    return response
  },

  // Remove payment method
  removePaymentMethod: async (paymentMethodId) => {
    const response = await api.delete(`/v1/auth/billing/payment-methods/${paymentMethodId}`)
    return response
  },

  // Get user invoices
  getInvoices: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`/v1/auth/billing/invoices?${queryString}`)
    return response
  },

  // Download invoice
  downloadInvoice: async (invoiceId) => {
    const response = await api.get(`/v1/auth/billing/invoices/${invoiceId}/download`, {
      responseType: 'blob'
    })
    return response
  }
}

export default authAPI
