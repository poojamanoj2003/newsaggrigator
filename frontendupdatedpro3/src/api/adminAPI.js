import api, { API_ENDPOINTS } from './axiosConfig'

export const adminAPI = {
  // Get admin dashboard statistics
  getDashboardStats: async () => {
    const response = await api.get(API_ENDPOINTS.ADMIN.DASHBOARD)
    return response
  },

  // Get all users with pagination and filtering
  getUsers: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ADMIN.USERS.GET_ALL}?${queryString}`)
    return response
  },

  // Get user by ID
  getUserById: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.ADMIN.USERS.GET_BY_ID}/${id}`)
    return response
  },

  // Update user role
  updateUserRole: async (id, roleData) => {
    const response = await api.put(`${API_ENDPOINTS.ADMIN.USERS.UPDATE_ROLE}/${id}`, roleData)
    return response
  },

  // Toggle user active status
  toggleUserStatus: async (id) => {
    const response = await api.put(`${API_ENDPOINTS.ADMIN.USERS.TOGGLE_STATUS}/${id}`)
    return response
  },

  // Delete user
  deleteUser: async (id) => {
    const response = await api.delete(`${API_ENDPOINTS.ADMIN.USERS.DELETE}/${id}`)
    return response
  },

  // Get moderation queue
  getModerationQueue: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ADMIN.MODERATION.QUEUE}?${queryString}`)
    return response
  },

  // Get pending annotations
  getPendingAnnotations: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ADMIN.MODERATION.PENDING_ANNOTATIONS}?${queryString}`)
    return response
  },

  // Get flagged articles
  getFlaggedArticles: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ADMIN.MODERATION.FLAGGED_ARTICLES}?${queryString}`)
    return response
  },

  // Get flagged annotations
  getFlaggedAnnotations: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ADMIN.MODERATION.FLAGGED_ANNOTATIONS}?${queryString}`)
    return response
  },

  // Get flagged sources
  getFlaggedSources: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ADMIN.MODERATION.FLAGGED_SOURCES}?${queryString}`)
    return response
  },

  // Approve article
  approveArticle: async (id, approvalData = {}) => {
    const response = await api.put(`${API_ENDPOINTS.ADMIN.MODERATION.APPROVE_ARTICLE}/${id}/approve`, approvalData)
    return response
  },

  // Reject article
  rejectArticle: async (id, rejectionData) => {
    const response = await api.put(`${API_ENDPOINTS.ADMIN.MODERATION.REJECT_ARTICLE}/${id}/reject`, rejectionData)
    return response
  },

  // Approve annotation
  approveAnnotation: async (id, approvalData = {}) => {
    const response = await api.put(`${API_ENDPOINTS.ADMIN.MODERATION.APPROVE_ANNOTATION}/${id}/approve`, approvalData)
    return response
  },

  // Reject annotation
  rejectAnnotation: async (id, rejectionData) => {
    const response = await api.put(`${API_ENDPOINTS.ADMIN.MODERATION.REJECT_ANNOTATION}/${id}/reject`, rejectionData)
    return response
  },

  // Verify source
  verifySource: async (id, verificationData = {}) => {
    const response = await api.put(`${API_ENDPOINTS.ADMIN.MODERATION.VERIFY_SOURCE}/${id}/verify`, verificationData)
    return response
  },

  // Get system analytics
  getSystemAnalytics: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ADMIN.ANALYTICS.SYSTEM}?${queryString}`)
    return response
  },

  // Get user growth analytics
  getUserGrowthAnalytics: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ADMIN.ANALYTICS.USER_GROWTH}?${queryString}`)
    return response
  },

  // Get article growth analytics
  getArticleGrowthAnalytics: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ADMIN.ANALYTICS.ARTICLE_GROWTH}?${queryString}`)
    return response
  },

  // Get annotation growth analytics
  getAnnotationGrowthAnalytics: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ADMIN.ANALYTICS.ANNOTATION_GROWTH}?${queryString}`)
    return response
  },

  // Get source growth analytics
  getSourceGrowthAnalytics: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ADMIN.ANALYTICS.SOURCE_GROWTH}?${queryString}`)
    return response
  },

  // Get user activity logs
  getUserActivityLogs: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ADMIN.ANALYTICS.USER_ACTIVITY}?${queryString}`)
    return response
  },

  // Send system-wide notification
  sendSystemNotification: async (notificationData) => {
    const response = await api.post(API_ENDPOINTS.ADMIN.NOTIFICATIONS.SEND_SYSTEM, notificationData)
    return response
  },

  // Get system health status
  getSystemHealth: async () => {
    const response = await api.get(API_ENDPOINTS.ADMIN.HEALTH.SYSTEM)
    return response
  },

  // Get database health status
  getDatabaseHealth: async () => {
    const response = await api.get(API_ENDPOINTS.ADMIN.HEALTH.DATABASE)
    return response
  },

  // Get API health status
  getAPIHealth: async () => {
    const response = await api.get(API_ENDPOINTS.ADMIN.HEALTH.API)
    return response
  },

  // Get cache health status
  getCacheHealth: async () => {
    const response = await api.get(API_ENDPOINTS.ADMIN.HEALTH.CACHE)
    return response
  },

  // Get queue health status
  getQueueHealth: async () => {
    const response = await api.get(API_ENDPOINTS.ADMIN.HEALTH.QUEUE)
    return response
  },

  // Get storage health status
  getStorageHealth: async () => {
    const response = await api.get(API_ENDPOINTS.ADMIN.HEALTH.STORAGE)
    return response
  },

  // Get external services health status
  getExternalServicesHealth: async () => {
    const response = await api.get(API_ENDPOINTS.ADMIN.HEALTH.EXTERNAL_SERVICES)
    return response
  },

  // Get performance metrics
  getPerformanceMetrics: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ADMIN.ANALYTICS.PERFORMANCE}?${queryString}`)
    return response
  },

  // Get error logs
  getErrorLogs: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ADMIN.ANALYTICS.ERROR_LOGS}?${queryString}`)
    return response
  },

  // Get security logs
  getSecurityLogs: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ADMIN.ANALYTICS.SECURITY_LOGS}?${queryString}`)
    return response
  },

  // Get audit logs
  getAuditLogs: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ADMIN.ANALYTICS.AUDIT_LOGS}?${queryString}`)
    return response
  },

  // Get backup status
  getBackupStatus: async () => {
    const response = await api.get(API_ENDPOINTS.ADMIN.BACKUP.STATUS)
    return response
  },

  // Create backup
  createBackup: async (backupData = {}) => {
    const response = await api.post(API_ENDPOINTS.ADMIN.BACKUP.CREATE, backupData)
    return response
  },

  // Restore backup
  restoreBackup: async (backupId, restoreData = {}) => {
    const response = await api.post(`${API_ENDPOINTS.ADMIN.BACKUP.RESTORE}/${backupId}`, restoreData)
    return response
  },

  // Get backup history
  getBackupHistory: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ADMIN.BACKUP.HISTORY}?${queryString}`)
    return response
  },

  // Download backup
  downloadBackup: async (backupId) => {
    const response = await api.get(`${API_ENDPOINTS.ADMIN.BACKUP.DOWNLOAD}/${backupId}`, {
      responseType: 'blob'
    })
    return response
  },

  // Get system configuration
  getSystemConfig: async () => {
    const response = await api.get(API_ENDPOINTS.ADMIN.CONFIG.SYSTEM)
    return response
  },

  // Update system configuration
  updateSystemConfig: async (configData) => {
    const response = await api.put(API_ENDPOINTS.ADMIN.CONFIG.SYSTEM, configData)
    return response
  },

  // Get feature flags
  getFeatureFlags: async () => {
    const response = await api.get(API_ENDPOINTS.ADMIN.CONFIG.FEATURE_FLAGS)
    return response
  },

  // Update feature flags
  updateFeatureFlags: async (featureFlags) => {
    const response = await api.put(API_ENDPOINTS.ADMIN.CONFIG.FEATURE_FLAGS, featureFlags)
    return response
  },

  // Get rate limit configuration
  getRateLimitConfig: async () => {
    const response = await api.get(API_ENDPOINTS.ADMIN.CONFIG.RATE_LIMITS)
    return response
  },

  // Update rate limit configuration
  updateRateLimitConfig: async (rateLimitConfig) => {
    const response = await api.put(API_ENDPOINTS.ADMIN.CONFIG.RATE_LIMITS, rateLimitConfig)
    return response
  },

  // Get email configuration
  getEmailConfig: async () => {
    const response = await api.get(API_ENDPOINTS.ADMIN.CONFIG.EMAIL)
    return response
  },

  // Update email configuration
  updateEmailConfig: async (emailConfig) => {
    const response = await api.put(API_ENDPOINTS.ADMIN.CONFIG.EMAIL, emailConfig)
    return response
  },

  // Test email configuration
  testEmailConfig: async (testData) => {
    const response = await api.post(API_ENDPOINTS.ADMIN.CONFIG.TEST_EMAIL, testData)
    return response
  },

  // Get webhook configuration
  getWebhookConfig: async () => {
    const response = await api.get(API_ENDPOINTS.ADMIN.CONFIG.WEBHOOKS)
    return response
  },

  // Update webhook configuration
  updateWebhookConfig: async (webhookConfig) => {
    const response = await api.put(API_ENDPOINTS.ADMIN.CONFIG.WEBHOOKS, webhookConfig)
    return response
  },

  // Test webhook configuration
  testWebhookConfig: async (testData) => {
    const response = await api.post(API_ENDPOINTS.ADMIN.CONFIG.TEST_WEBHOOK, testData)
    return response
  },

  // Get maintenance mode status
  getMaintenanceMode: async () => {
    const response = await api.get(API_ENDPOINTS.ADMIN.MAINTENANCE.STATUS)
    return response
  },

  // Enable maintenance mode
  enableMaintenanceMode: async (maintenanceData) => {
    const response = await api.post(API_ENDPOINTS.ADMIN.MAINTENANCE.ENABLE, maintenanceData)
    return response
  },

  // Disable maintenance mode
  disableMaintenanceMode: async () => {
    const response = await api.post(API_ENDPOINTS.ADMIN.MAINTENANCE.DISABLE)
    return response
  },

  // Get maintenance schedule
  getMaintenanceSchedule: async () => {
    const response = await api.get(API_ENDPOINTS.ADMIN.MAINTENANCE.SCHEDULE)
    return response
  },

  // Update maintenance schedule
  updateMaintenanceSchedule: async (scheduleData) => {
    const response = await api.put(API_ENDPOINTS.ADMIN.MAINTENANCE.SCHEDULE, scheduleData)
    return response
  }
}

export default adminAPI
