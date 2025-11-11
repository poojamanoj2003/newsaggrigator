import api, { API_ENDPOINTS } from './axiosConfig'

export const sourcesAPI = {
  // Get all sources with pagination and filtering
  getSources: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.SOURCES.GET_ALL}?${queryString}`)
    return response
  },

  // Get source by ID
  getSourceById: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SOURCES.GET_BY_ID}/${id}`)
    return response
  },

  // Create new source
  createSource: async (sourceData) => {
    const response = await api.post(API_ENDPOINTS.SOURCES.CREATE, sourceData)
    return response
  },

  // Update source
  updateSource: async (id, sourceData) => {
    const response = await api.put(`${API_ENDPOINTS.SOURCES.UPDATE}/${id}`, sourceData)
    return response
  },

  // Delete source
  deleteSource: async (id) => {
    const response = await api.delete(`${API_ENDPOINTS.SOURCES.DELETE}/${id}`)
    return response
  },

  // Rate source
  rateSource: async (id, ratingData) => {
    const response = await api.post(`${API_ENDPOINTS.SOURCES.RATE}/${id}`, ratingData)
    return response
  },

  // Flag source
  flagSource: async (id, reason) => {
    const response = await api.post(`${API_ENDPOINTS.SOURCES.FLAG}/${id}`, { reason })
    return response
  },

  // Get sources by category
  getSourcesByCategory: async (category, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.SOURCES.BY_CATEGORY}/${category}?${queryString}`)
    return response
  },

  // Get sources by reliability score
  getSourcesByReliability: async (minScore, params = {}) => {
    const queryString = new URLSearchParams({ minScore, ...params }).toString()
    const response = await api.get(`${API_ENDPOINTS.SOURCES.BY_RELIABILITY}?${queryString}`)
    return response
  },

  // Get source statistics
  getSourceStats: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SOURCES.STATS}/${id}`)
    return response
  },

  // Get source reliability score
  getSourceReliabilityScore: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SOURCES.RELIABILITY_SCORE}/${id}`)
    return response
  },

  // Get source verification status
  getSourceVerificationStatus: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SOURCES.VERIFICATION_STATUS}/${id}`)
    return response
  },

  // Update source verification status
  updateSourceVerificationStatus: async (id, status) => {
    const response = await api.put(`${API_ENDPOINTS.SOURCES.VERIFICATION_STATUS}/${id}`, { status })
    return response
  },

  // Get source categories
  getSourceCategories: async () => {
    const response = await api.get(API_ENDPOINTS.SOURCES.CATEGORIES)
    return response
  },

  // Get popular source tags
  getPopularSourceTags: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.SOURCES.POPULAR_TAGS}?${queryString}`)
    return response
  },

  // Get source recommendations
  getSourceRecommendations: async (id, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.SOURCES.RECOMMENDATIONS}/${id}?${queryString}`)
    return response
  },

  // Get source feed
  getSourceFeed: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.SOURCES.FEED}?${queryString}`)
    return response
  },

  // Get source timeline
  getSourceTimeline: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.SOURCES.TIMELINE}?${queryString}`)
    return response
  },

  // Export source
  exportSource: async (id, format = 'pdf') => {
    const response = await api.get(`${API_ENDPOINTS.SOURCES.EXPORT}/${id}?format=${format}`, {
      responseType: 'blob'
    })
    return response
  },

  // Get source analytics
  getSourceAnalytics: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SOURCES.ANALYTICS}/${id}`)
    return response
  },

  // Get source insights
  getSourceInsights: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SOURCES.INSIGHTS}/${id}`)
    return response
  },

  // Get source impact score
  getSourceImpactScore: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SOURCES.IMPACT_SCORE}/${id}`)
    return response
  },

  // Get source credibility score
  getSourceCredibilityScore: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SOURCES.CREDIBILITY_SCORE}/${id}`)
    return response
  },

  // Get source moderation history
  getSourceModerationHistory: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SOURCES.MODERATION_HISTORY}/${id}`)
    return response
  },

  // Get source dispute history
  getSourceDisputeHistory: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SOURCES.DISPUTE_HISTORY}/${id}`)
    return response
  },

  // Dispute source
  disputeSource: async (id, disputeData) => {
    const response = await api.post(`${API_ENDPOINTS.SOURCES.DISPUTE}/${id}`, disputeData)
    return response
  },

  // Resolve source dispute
  resolveSourceDispute: async (id, resolutionData) => {
    const response = await api.post(`${API_ENDPOINTS.SOURCES.RESOLVE_DISPUTE}/${id}`, resolutionData)
    return response
  },

  // Get source collaboration
  getSourceCollaboration: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SOURCES.COLLABORATION}/${id}`)
    return response
  },

  // Invite collaborator to source
  inviteCollaborator: async (id, collaboratorData) => {
    const response = await api.post(`${API_ENDPOINTS.SOURCES.INVITE_COLLABORATOR}/${id}`, collaboratorData)
    return response
  },

  // Remove collaborator from source
  removeCollaborator: async (id, collaboratorId) => {
    const response = await api.delete(`${API_ENDPOINTS.SOURCES.REMOVE_COLLABORATOR}/${id}/${collaboratorId}`)
    return response
  },

  // Get source version history
  getSourceVersionHistory: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SOURCES.VERSION_HISTORY}/${id}`)
    return response
  },

  // Restore source version
  restoreSourceVersion: async (id, versionId) => {
    const response = await api.post(`${API_ENDPOINTS.SOURCES.RESTORE_VERSION}/${id}`, { versionId })
    return response
  },

  // Get source diff
  getSourceDiff: async (id, version1, version2) => {
    const response = await api.get(`${API_ENDPOINTS.SOURCES.DIFF}/${id}?v1=${version1}&v2=${version2}`)
    return response
  },

  // Get source metadata
  getSourceMetadata: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SOURCES.METADATA}/${id}`)
    return response
  },

  // Update source metadata
  updateSourceMetadata: async (id, metadata) => {
    const response = await api.put(`${API_ENDPOINTS.SOURCES.METADATA}/${id}`, metadata)
    return response
  },

  // Get source relationships
  getSourceRelationships: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.SOURCES.RELATIONSHIPS}/${id}`)
    return response
  },

  // Create source relationship
  createSourceRelationship: async (id, relationshipData) => {
    const response = await api.post(`${API_ENDPOINTS.SOURCES.RELATIONSHIPS}/${id}`, relationshipData)
    return response
  },

  // Delete source relationship
  deleteSourceRelationship: async (id, relationshipId) => {
    const response = await api.delete(`${API_ENDPOINTS.SOURCES.RELATIONSHIPS}/${id}/${relationshipId}`)
    return response
  }
}

export default sourcesAPI
