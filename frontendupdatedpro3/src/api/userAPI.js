import api, { API_ENDPOINTS } from './axiosConfig'

export const userAPI = {
  // Get user profile
  getUserProfile: async (userId) => {
    const response = await api.get(`/v1/users/${userId}/profile`)
    return response
  },

  // Update user profile
  updateUserProfile: async (userId, profileData) => {
    const response = await api.put(`/v1/users/${userId}/profile`, profileData)
    return response
  },

  // Get user statistics
  getUserStats: async (userId) => {
    const response = await api.get(`/v1/users/${userId}/stats`)
    return response
  },

  // Get user reputation history
  getUserReputationHistory: async (userId, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`/v1/users/${userId}/reputation/history?${queryString}`)
    return response
  },

  // Get user achievements
  getUserAchievements: async (userId) => {
    const response = await api.get(`/v1/users/${userId}/achievements`)
    return response
  },

  // Get user badges
  getUserBadges: async (userId) => {
    const response = await api.get(`/v1/users/${userId}/badges`)
    return response
  },

  // Get user leaderboard position
  getUserLeaderboardPosition: async (userId) => {
    const response = await api.get(`/v1/users/${userId}/leaderboard/position`)
    return response
  },

  // Get user contribution stats
  getUserContributionStats: async (userId) => {
    const response = await api.get(`/v1/users/${userId}/contributions/stats`)
    return response
  },

  // Get user moderation history
  getUserModerationHistory: async (userId, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`/v1/users/${userId}/moderation/history?${queryString}`)
    return response
  },

  // Get user subscription status
  getUserSubscriptionStatus: async (userId) => {
    const response = await api.get(`/v1/users/${userId}/subscription/status`)
    return response
  },

  // Get user API keys
  getUserAPIKeys: async (userId) => {
    const response = await api.get(`/v1/users/${userId}/api/keys`)
    return response
  },

  // Create new API key
  createUserAPIKey: async (userId, keyData) => {
    const response = await api.post(`/v1/users/${userId}/api/keys`, keyData)
    return response
  },

  // Delete API key
  deleteUserAPIKey: async (userId, keyId) => {
    const response = await api.delete(`/v1/users/${userId}/api/keys/${keyId}`)
    return response
  },

  // Get user webhook endpoints
  getUserWebhookEndpoints: async (userId) => {
    const response = await api.get(`/v1/users/${userId}/webhooks`)
    return response
  },

  // Create webhook endpoint
  createUserWebhookEndpoint: async (userId, webhookData) => {
    const response = await api.post(`/v1/users/${userId}/webhooks`, webhookData)
    return response
  },

  // Delete webhook endpoint
  deleteUserWebhookEndpoint: async (userId, webhookId) => {
    const response = await api.delete(`/v1/users/${userId}/webhooks/${webhookId}`)
    return response
  },

  // Test webhook endpoint
  testUserWebhookEndpoint: async (userId, webhookId) => {
    const response = await api.post(`/v1/users/${userId}/webhooks/${webhookId}/test`)
    return response
  },

  // Get user audit log
  getUserAuditLog: async (userId, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`/v1/users/${userId}/audit/log?${queryString}`)
    return response
  },

  // Get user data usage
  getUserDataUsage: async (userId) => {
    const response = await api.get(`/v1/users/${userId}/data/usage`)
    return response
  },

  // Get user rate limits
  getUserRateLimits: async (userId) => {
    const response = await api.get(`/v1/users/${userId}/rate-limits`)
    return response
  },

  // Get user billing information
  getUserBillingInfo: async (userId) => {
    const response = await api.get(`/v1/users/${userId}/billing/info`)
    return response
  },

  // Update user billing information
  updateUserBillingInfo: async (userId, billingData) => {
    const response = await api.put(`/v1/users/${userId}/billing/info`, billingData)
    return response
  },

  // Get user payment methods
  getUserPaymentMethods: async (userId) => {
    const response = await api.get(`/v1/users/${userId}/billing/payment-methods`)
    return response
  },

  // Add payment method
  addUserPaymentMethod: async (userId, paymentData) => {
    const response = await api.post(`/v1/users/${userId}/billing/payment-methods`, paymentData)
    return response
  },

  // Remove payment method
  removeUserPaymentMethod: async (userId, paymentMethodId) => {
    const response = await api.delete(`/v1/users/${userId}/billing/payment-methods/${paymentMethodId}`)
    return response
  },

  // Get user invoices
  getUserInvoices: async (userId, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`/v1/users/${userId}/billing/invoices?${queryString}`)
    return response
  },

  // Download user invoice
  downloadUserInvoice: async (userId, invoiceId) => {
    const response = await api.get(`/v1/users/${userId}/billing/invoices/${invoiceId}/download`, {
      responseType: 'blob'
    })
    return response
  },

  // Get user preferences
  getUserPreferences: async (userId) => {
    const response = await api.get(`/v1/users/${userId}/preferences`)
    return response
  },

  // Update user preferences
  updateUserPreferences: async (userId, preferences) => {
    const response = await api.put(`/v1/users/${userId}/preferences`, preferences)
    return response
  },

  // Get user activity
  getUserActivity: async (userId, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`/v1/users/${userId}/activity?${queryString}`)
    return response
  },

  // Get user sessions
  getUserSessions: async (userId) => {
    const response = await api.get(`/v1/users/${userId}/sessions`)
    return response
  },

  // Revoke user session
  revokeUserSession: async (userId, sessionId) => {
    const response = await api.delete(`/v1/users/${userId}/sessions/${sessionId}`)
    return response
  },

  // Revoke all user sessions
  revokeAllUserSessions: async (userId) => {
    const response = await api.delete(`/v1/users/${userId}/sessions`)
    return response
  },

  // Enable two-factor authentication
  enableUser2FA: async (userId) => {
    const response = await api.post(`/v1/users/${userId}/2fa/enable`)
    return response
  },

  // Disable two-factor authentication
  disableUser2FA: async (userId, password) => {
    const response = await api.post(`/v1/users/${userId}/2fa/disable`, { password })
    return response
  },

  // Verify two-factor authentication
  verifyUser2FA: async (userId, code) => {
    const response = await api.post(`/v1/users/${userId}/2fa/verify`, { code })
    return response
  },

  // Get backup codes for 2FA
  getUserBackupCodes: async (userId) => {
    const response = await api.get(`/v1/users/${userId}/2fa/backup-codes`)
    return response
  },

  // Generate new backup codes
  generateUserBackupCodes: async (userId) => {
    const response = await api.post(`/v1/users/${userId}/2fa/backup-codes`)
    return response
  },

  // Link social account
  linkUserSocialAccount: async (userId, provider, code) => {
    const response = await api.post(`/v1/users/${userId}/social/link`, { provider, code })
    return response
  },

  // Unlink social account
  unlinkUserSocialAccount: async (userId, provider) => {
    const response = await api.delete(`/v1/users/${userId}/social/unlink/${provider}`)
    return response
  },

  // Get linked social accounts
  getLinkedUserSocialAccounts: async (userId) => {
    const response = await api.get(`/v1/users/${userId}/social/accounts`)
    return response
  },

  // Get user notifications preferences
  getUserNotificationPreferences: async (userId) => {
    const response = await api.get(`/v1/users/${userId}/notifications/preferences`)
    return response
  },

  // Update user notifications preferences
  updateUserNotificationPreferences: async (userId, preferences) => {
    const response = await api.put(`/v1/users/${userId}/notifications/preferences`, preferences)
    return response
  },

  // Get user privacy settings
  getUserPrivacySettings: async (userId) => {
    const response = await api.get(`/v1/users/${userId}/privacy/settings`)
    return response
  },

  // Update user privacy settings
  updateUserPrivacySettings: async (userId, settings) => {
    const response = await api.put(`/v1/users/${userId}/privacy/settings`, settings)
    return response
  },

  // Get user security log
  getUserSecurityLog: async (userId, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`/v1/users/${userId}/security/log?${queryString}`)
    return response
  },

  // Export user data
  exportUserData: async (userId) => {
    const response = await api.get(`/v1/users/${userId}/export`, {
      responseType: 'blob'
    })
    return response
  },

  // Delete user account
  deleteUserAccount: async (userId, password) => {
    const response = await api.delete(`/v1/users/${userId}/account`, { data: { password } })
    return response
  }
}

export default userAPI
