import api, { API_ENDPOINTS } from './axiosConfig'

export const subscriptionsAPI = {
  // Get all subscriptions with pagination and filtering
  getSubscriptions: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.GET_ALL}?${queryString}`)
    return response
  },

  // Get subscription by ID
  getSubscriptionById: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.GET_BY_ID}/${id}`)
    return response
  },

  // Create new subscription
  createSubscription: async (subscriptionData) => {
    const response = await api.post(API_ENDPOINTS.SUBSCRIPTIONS.CREATE, subscriptionData)
    return response
  },

  // Update subscription
  updateSubscription: async (id, subscriptionData) => {
    const response = await api.put(`${API_ENDPOINTS.SUBSCRIPTIONS.UPDATE}/${id}`, subscriptionData)
    return response
  },

  // Delete subscription
  deleteSubscription: async (id) => {
    const response = await api.delete(`${API_ENDPOINTS.SUBSCRIPTIONS.DELETE}/${id}`)
    return response
  },

  // Get subscriptions by user
  getSubscriptionsByUser: async (userId, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.BY_USER}/${userId}?${queryString}`)
    return response
  },

  // Get subscriptions by category
  getSubscriptionsByCategory: async (category, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.BY_CATEGORY}/${category}?${queryString}`)
    return response
  },

  // Get subscriptions by keyword
  getSubscriptionsByKeyword: async (keyword, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.BY_KEYWORD}/${keyword}?${queryString}`)
    return response
  },

  // Get subscription statistics
  getSubscriptionStats: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.STATS}/${id}`)
    return response
  },

  // Get subscription history
  getSubscriptionHistory: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.HISTORY}/${id}`)
    return response
  },

  // Get subscription analytics
  getSubscriptionAnalytics: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.ANALYTICS}/${id}`)
    return response
  },

  // Get subscription insights
  getSubscriptionInsights: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.INSIGHTS}/${id}`)
    return response
  },

  // Get subscription impact score
  getSubscriptionImpactScore: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.IMPACT_SCORE}/${id}`)
    return response
  },

  // Get subscription credibility score
  getSubscriptionCredibilityScore: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.CREDIBILITY_SCORE}/${id}`)
    return response
  },

  // Get subscription verification status
  getSubscriptionVerificationStatus: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.VERIFICATION_STATUS}/${id}`)
    return response
  },

  // Update subscription verification status
  updateSubscriptionVerificationStatus: async (id, status) => {
    const response = await api.put(`${API_ENDPOINTS.SUBSCRIPTIONS.VERIFICATION_STATUS}/${id}`, { status })
    return response
  },

  // Get subscription moderation history
  getSubscriptionModerationHistory: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.MODERATION_HISTORY}/${id}`)
    return response
  },

  // Get subscription dispute history
  getSubscriptionDisputeHistory: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.DISPUTE_HISTORY}/${id}`)
    return response
  },

  // Dispute subscription
  disputeSubscription: async (id, disputeData) => {
    const response = await api.post(`${API_ENDPOINTS.SUBSCRIPTIONS.DISPUTE}/${id}`, disputeData)
    return response
  },

  // Resolve subscription dispute
  resolveSubscriptionDispute: async (id, resolutionData) => {
    const response = await api.post(`${API_ENDPOINTS.SUBSCRIPTIONS.RESOLVE_DISPUTE}/${id}`, resolutionData)
    return response
  },

  // Get subscription collaboration
  getSubscriptionCollaboration: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.COLLABORATION}/${id}`)
    return response
  },

  // Invite collaborator to subscription
  inviteCollaborator: async (id, collaboratorData) => {
    const response = await api.post(`${API_ENDPOINTS.SUBSCRIPTIONS.INVITE_COLLABORATOR}/${id}`, collaboratorData)
    return response
  },

  // Remove collaborator from subscription
  removeCollaborator: async (id, collaboratorId) => {
    const response = await api.delete(`${API_ENDPOINTS.SUBSCRIPTIONS.REMOVE_COLLABORATOR}/${id}/${collaboratorId}`)
    return response
  },

  // Get subscription version history
  getSubscriptionVersionHistory: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.VERSION_HISTORY}/${id}`)
    return response
  },

  // Restore subscription version
  restoreSubscriptionVersion: async (id, versionId) => {
    const response = await api.post(`${API_ENDPOINTS.SUBSCRIPTIONS.RESTORE_VERSION}/${id}`, { versionId })
    return response
  },

  // Get subscription diff
  getSubscriptionDiff: async (id, version1, version2) => {
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.DIFF}/${id}?v1=${version1}&v2=${version2}`)
    return response
  },

  // Get subscription metadata
  getSubscriptionMetadata: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.METADATA}/${id}`)
    return response
  },

  // Update subscription metadata
  updateSubscriptionMetadata: async (id, metadata) => {
    const response = await api.put(`${API_ENDPOINTS.SUBSCRIPTIONS.METADATA}/${id}`, metadata)
    return response
  },

  // Get subscription relationships
  getSubscriptionRelationships: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.RELATIONSHIPS}/${id}`)
    return response
  },

  // Create subscription relationship
  createSubscriptionRelationship: async (id, relationshipData) => {
    const response = await api.post(`${API_ENDPOINTS.SUBSCRIPTIONS.RELATIONSHIPS}/${id}`, relationshipData)
    return response
  },

  // Delete subscription relationship
  deleteSubscriptionRelationship: async (id, relationshipId) => {
    const response = await api.delete(`${API_ENDPOINTS.SUBSCRIPTIONS.RELATIONSHIPS}/${id}/${relationshipId}`)
    return response
  },

  // Get subscription recommendations
  getSubscriptionRecommendations: async (id, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.RECOMMENDATIONS}/${id}?${queryString}`)
    return response
  },

  // Get subscription feed
  getSubscriptionFeed: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.FEED}?${queryString}`)
    return response
  },

  // Get subscription timeline
  getSubscriptionTimeline: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.TIMELINE}?${queryString}`)
    return response
  },

  // Export subscription
  exportSubscription: async (id, format = 'pdf') => {
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.EXPORT}/${id}?format=${format}`, {
      responseType: 'blob'
    })
    return response
  },

  // Get subscription categories
  getSubscriptionCategories: async () => {
    const response = await api.get(API_ENDPOINTS.SUBSCRIPTIONS.CATEGORIES)
    return response
  },

  // Get popular subscription tags
  getPopularSubscriptionTags: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.POPULAR_TAGS}?${queryString}`)
    return response
  },

  // Get subscription tags
  getSubscriptionTags: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.TAGS}/${id}`)
    return response
  },

  // Update subscription tags
  updateSubscriptionTags: async (id, tags) => {
    const response = await api.put(`${API_ENDPOINTS.SUBSCRIPTIONS.TAGS}/${id}`, { tags })
    return response
  },

  // Get subscription comments
  getSubscriptionComments: async (id, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.COMMENTS}/${id}?${queryString}`)
    return response
  },

  // Add comment to subscription
  addComment: async (id, commentData) => {
    const response = await api.post(`${API_ENDPOINTS.SUBSCRIPTIONS.COMMENTS}/${id}`, commentData)
    return response
  },

  // Get subscription replies
  getSubscriptionReplies: async (id, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.REPLIES}/${id}?${queryString}`)
    return response
  },

  // Reply to subscription
  replyToSubscription: async (id, replyData) => {
    const response = await api.post(`${API_ENDPOINTS.SUBSCRIPTIONS.REPLIES}/${id}`, replyData)
    return response
  },

  // Get subscription evidence
  getSubscriptionEvidence: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SUBSCRIPTIONS.EVIDENCE}/${id}`)
    return response
  },

  // Add evidence to subscription
  addEvidence: async (id, evidenceData) => {
    const response = await api.post(`${API_ENDPOINTS.SUBSCRIPTIONS.EVIDENCE}/${id}`, evidenceData)
    return response
  }
}

export default subscriptionsAPI
