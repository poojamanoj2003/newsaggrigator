import api, { API_ENDPOINTS } from './axiosConfig'

export const notificationsAPI = {
  // Get all notifications with pagination and filtering
  getNotifications: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.GET_ALL}?${queryString}`)
    return response
  },

  // Get notification by ID
  getNotificationById: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.GET_BY_ID}/${id}`)
    return response
  },

  // Create new notification
  createNotification: async (notificationData) => {
    const response = await api.post(API_ENDPOINTS.NOTIFICATIONS.CREATE, notificationData)
    return response
  },

  // Update notification
  updateNotification: async (id, notificationData) => {
    const response = await api.put(`${API_ENDPOINTS.NOTIFICATIONS.UPDATE}/${id}`, notificationData)
    return response
  },

  // Delete notification
  deleteNotification: async (id) => {
    const response = await api.delete(`${API_ENDPOINTS.NOTIFICATIONS.DELETE}/${id}`)
    return response
  },

  // Mark notification as read
  markAsRead: async (id) => {
    const response = await api.put(`${API_ENDPOINTS.NOTIFICATIONS.MARK_READ}/${id}`)
    return response
  },

  // Mark all notifications as read
  markAllAsRead: async () => {
    const response = await api.put(API_ENDPOINTS.NOTIFICATIONS.MARK_ALL_READ)
    return response
  },

  // Get notifications by user
  getNotificationsByUser: async (userId, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.BY_USER}/${userId}?${queryString}`)
    return response
  },

  // Get notifications by type
  getNotificationsByType: async (type, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.BY_TYPE}/${type}?${queryString}`)
    return response
  },

  // Get unread notifications count
  getUnreadCount: async () => {
    const response = await api.get(API_ENDPOINTS.NOTIFICATIONS.UNREAD_COUNT)
    return response
  },

  // Get notification statistics
  getNotificationStats: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.STATS}/${id}`)
    return response
  },

  // Get notification history
  getNotificationHistory: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.HISTORY}/${id}`)
    return response
  },

  // Get notification analytics
  getNotificationAnalytics: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.ANALYTICS}/${id}`)
    return response
  },

  // Get notification insights
  getNotificationInsights: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.INSIGHTS}/${id}`)
    return response
  },

  // Get notification impact score
  getNotificationImpactScore: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.IMPACT_SCORE}/${id}`)
    return response
  },

  // Get notification credibility score
  getNotificationCredibilityScore: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.CREDIBILITY_SCORE}/${id}`)
    return response
  },

  // Get notification verification status
  getNotificationVerificationStatus: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.VERIFICATION_STATUS}/${id}`)
    return response
  },

  // Update notification verification status
  updateNotificationVerificationStatus: async (id, status) => {
    const response = await api.put(`${API_ENDPOINTS.NOTIFICATIONS.VERIFICATION_STATUS}/${id}`, { status })
    return response
  },

  // Get notification moderation history
  getNotificationModerationHistory: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.MODERATION_HISTORY}/${id}`)
    return response
  },

  // Get notification dispute history
  getNotificationDisputeHistory: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.DISPUTE_HISTORY}/${id}`)
    return response
  },

  // Dispute notification
  disputeNotification: async (id, disputeData) => {
    const response = await api.post(`${API_ENDPOINTS.NOTIFICATIONS.DISPUTE}/${id}`, disputeData)
    return response
  },

  // Resolve notification dispute
  resolveNotificationDispute: async (id, resolutionData) => {
    const response = await api.post(`${API_ENDPOINTS.NOTIFICATIONS.RESOLVE_DISPUTE}/${id}`, resolutionData)
    return response
  },

  // Get notification collaboration
  getNotificationCollaboration: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.COLLABORATION}/${id}`)
    return response
  },

  // Invite collaborator to notification
  inviteCollaborator: async (id, collaboratorData) => {
    const response = await api.post(`${API_ENDPOINTS.NOTIFICATIONS.INVITE_COLLABORATOR}/${id}`, collaboratorData)
    return response
  },

  // Remove collaborator from notification
  removeCollaborator: async (id, collaboratorId) => {
    const response = await api.delete(`${API_ENDPOINTS.NOTIFICATIONS.REMOVE_COLLABORATOR}/${id}/${collaboratorId}`)
    return response
  },

  // Get notification version history
  getNotificationVersionHistory: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.VERSION_HISTORY}/${id}`)
    return response
  },

  // Restore notification version
  restoreNotificationVersion: async (id, versionId) => {
    const response = await api.post(`${API_ENDPOINTS.NOTIFICATIONS.RESTORE_VERSION}/${id}`, { versionId })
    return response
  },

  // Get notification diff
  getNotificationDiff: async (id, version1, version2) => {
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.DIFF}/${id}?v1=${version1}&v2=${version2}`)
    return response
  },

  // Get notification metadata
  getNotificationMetadata: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.METADATA}/${id}`)
    return response
  },

  // Update notification metadata
  updateNotificationMetadata: async (id, metadata) => {
    const response = await api.put(`${API_ENDPOINTS.NOTIFICATIONS.METADATA}/${id}`, metadata)
    return response
  },

  // Get notification relationships
  getNotificationRelationships: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.RELATIONSHIPS}/${id}`)
    return response
  },

  // Create notification relationship
  createNotificationRelationship: async (id, relationshipData) => {
    const response = await api.post(`${API_ENDPOINTS.NOTIFICATIONS.RELATIONSHIPS}/${id}`, relationshipData)
    return response
  },

  // Delete notification relationship
  deleteNotificationRelationship: async (id, relationshipId) => {
    const response = await api.delete(`${API_ENDPOINTS.NOTIFICATIONS.RELATIONSHIPS}/${id}/${relationshipId}`)
    return response
  },

  // Get notification recommendations
  getNotificationRecommendations: async (id, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.RECOMMENDATIONS}/${id}?${queryString}`)
    return response
  },

  // Get notification feed
  getNotificationFeed: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.FEED}?${queryString}`)
    return response
  },

  // Get notification timeline
  getNotificationTimeline: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.TIMELINE}?${queryString}`)
    return response
  },

  // Export notification
  exportNotification: async (id, format = 'pdf') => {
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.EXPORT}/${id}?format=${format}`, {
      responseType: 'blob'
    })
    return response
  },

  // Get notification categories
  getNotificationCategories: async () => {
    const response = await api.get(API_ENDPOINTS.NOTIFICATIONS.CATEGORIES)
    return response
  },

  // Get popular notification tags
  getPopularNotificationTags: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.POPULAR_TAGS}?${queryString}`)
    return response
  },

  // Get notification tags
  getNotificationTags: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.TAGS}/${id}`)
    return response
  },

  // Update notification tags
  updateNotificationTags: async (id, tags) => {
    const response = await api.put(`${API_ENDPOINTS.NOTIFICATIONS.TAGS}/${id}`, { tags })
    return response
  },

  // Get notification comments
  getNotificationComments: async (id, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.COMMENTS}/${id}?${queryString}`)
    return response
  },

  // Add comment to notification
  addComment: async (id, commentData) => {
    const response = await api.post(`${API_ENDPOINTS.NOTIFICATIONS.COMMENTS}/${id}`, commentData)
    return response
  },

  // Get notification replies
  getNotificationReplies: async (id, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.REPLIES}/${id}?${queryString}`)
    return response
  },

  // Reply to notification
  replyToNotification: async (id, replyData) => {
    const response = await api.post(`${API_ENDPOINTS.NOTIFICATIONS.REPLIES}/${id}`, replyData)
    return response
  },

  // Get notification evidence
  getNotificationEvidence: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.NOTIFICATIONS.EVIDENCE}/${id}`)
    return response
  },

  // Add evidence to notification
  addEvidence: async (id, evidenceData) => {
    const response = await api.post(`${API_ENDPOINTS.NOTIFICATIONS.EVIDENCE}/${id}`, evidenceData)
    return response
  }
}

export default notificationsAPI
