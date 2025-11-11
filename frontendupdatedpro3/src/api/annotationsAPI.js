import api, { API_ENDPOINTS } from './axiosConfig'

export const annotationsAPI = {
  // Get all annotations with pagination and filtering
  getAnnotations: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.GET_ALL}?${queryString}`)
    return response
  },

  // Get annotation by ID
  getAnnotationById: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.GET_BY_ID}/${id}`)
    return response
  },

  // Create new annotation
  createAnnotation: async (annotationData) => {
    const response = await api.post(API_ENDPOINTS.ANNOTATIONS.CREATE, annotationData)
    return response
  },

  // Update annotation
  updateAnnotation: async (id, annotationData) => {
    const response = await api.put(`${API_ENDPOINTS.ANNOTATIONS.UPDATE}/${id}`, annotationData)
    return response
  },

  // Delete annotation
  deleteAnnotation: async (id) => {
    const response = await api.delete(`${API_ENDPOINTS.ANNOTATIONS.DELETE}/${id}`)
    return response
  },

  // Vote on annotation
  voteOnAnnotation: async (id, voteType) => {
    const response = await api.post(`${API_ENDPOINTS.ANNOTATIONS.VOTE}/${id}`, { voteType })
    return response
  },

  // Flag annotation
  flagAnnotation: async (id, reason) => {
    const response = await api.post(`${API_ENDPOINTS.ANNOTATIONS.FLAG}/${id}`, { reason })
    return response
  },

  // Get annotations by article
  getAnnotationsByArticle: async (articleId, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.BY_ARTICLE}/${articleId}?${queryString}`)
    return response
  },

  // Get annotations by user
  getAnnotationsByUser: async (userId, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.BY_USER}/${userId}?${queryString}`)
    return response
  },

  // Get annotation statistics
  getAnnotationStats: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.STATS}/${id}`)
    return response
  },

  // Get annotation history
  getAnnotationHistory: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.HISTORY}/${id}`)
    return response
  },

  // Get annotation evidence
  getAnnotationEvidence: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.EVIDENCE}/${id}`)
    return response
  },

  // Add evidence to annotation
  addEvidence: async (id, evidenceData) => {
    const response = await api.post(`${API_ENDPOINTS.ANNOTATIONS.EVIDENCE}/${id}`, evidenceData)
    return response
  },

  // Get annotation replies
  getAnnotationReplies: async (id, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.REPLIES}/${id}?${queryString}`)
    return response
  },

  // Reply to annotation
  replyToAnnotation: async (id, replyData) => {
    const response = await api.post(`${API_ENDPOINTS.ANNOTATIONS.REPLIES}/${id}`, replyData)
    return response
  },

  // Get annotation tags
  getAnnotationTags: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.TAGS}/${id}`)
    return response
  },

  // Update annotation tags
  updateAnnotationTags: async (id, tags) => {
    const response = await api.put(`${API_ENDPOINTS.ANNOTATIONS.TAGS}/${id}`, { tags })
    return response
  },

  // Get annotation categories
  getAnnotationCategories: async () => {
    const response = await api.get(API_ENDPOINTS.ANNOTATIONS.CATEGORIES)
    return response
  },

  // Get popular annotation tags
  getPopularAnnotationTags: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.POPULAR_TAGS}?${queryString}`)
    return response
  },

  // Get annotation recommendations
  getAnnotationRecommendations: async (id, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.RECOMMENDATIONS}/${id}?${queryString}`)
    return response
  },

  // Get annotation feed
  getAnnotationFeed: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.FEED}?${queryString}`)
    return response
  },

  // Get annotation timeline
  getAnnotationTimeline: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.TIMELINE}?${queryString}`)
    return response
  },

  // Export annotation
  exportAnnotation: async (id, format = 'pdf') => {
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.EXPORT}/${id}?format=${format}`, {
      responseType: 'blob'
    })
    return response
  },

  // Get annotation analytics
  getAnnotationAnalytics: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.ANALYTICS}/${id}`)
    return response
  },

  // Get annotation insights
  getAnnotationInsights: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.INSIGHTS}/${id}`)
    return response
  },

  // Get annotation impact score
  getAnnotationImpactScore: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.IMPACT_SCORE}/${id}`)
    return response
  },

  // Get annotation credibility score
  getAnnotationCredibilityScore: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.CREDIBILITY_SCORE}/${id}`)
    return response
  },

  // Get annotation verification status
  getAnnotationVerificationStatus: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.VERIFICATION_STATUS}/${id}`)
    return response
  },

  // Update annotation verification status
  updateAnnotationVerificationStatus: async (id, status) => {
    const response = await api.put(`${API_ENDPOINTS.ANNOTATIONS.VERIFICATION_STATUS}/${id}`, { status })
    return response
  },

  // Get annotation moderation history
  getAnnotationModerationHistory: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.MODERATION_HISTORY}/${id}`)
    return response
  },

  // Get annotation dispute history
  getAnnotationDisputeHistory: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.DISPUTE_HISTORY}/${id}`)
    return response
  },

  // Dispute annotation
  disputeAnnotation: async (id, disputeData) => {
    const response = await api.post(`${API_ENDPOINTS.ANNOTATIONS.DISPUTE}/${id}`, disputeData)
    return response
  },

  // Resolve annotation dispute
  resolveAnnotationDispute: async (id, resolutionData) => {
    const response = await api.post(`${API_ENDPOINTS.ANNOTATIONS.RESOLVE_DISPUTE}/${id}`, resolutionData)
    return response
  },

  // Get annotation collaboration
  getAnnotationCollaboration: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.COLLABORATION}/${id}`)
    return response
  },

  // Invite collaborator to annotation
  inviteCollaborator: async (id, collaboratorData) => {
    const response = await api.post(`${API_ENDPOINTS.ANNOTATIONS.INVITE_COLLABORATOR}/${id}`, collaboratorData)
    return response
  },

  // Remove collaborator from annotation
  removeCollaborator: async (id, collaboratorId) => {
    const response = await api.delete(`${API_ENDPOINTS.ANNOTATIONS.REMOVE_COLLABORATOR}/${id}/${collaboratorId}`)
    return response
  },

  // Get annotation version history
  getAnnotationVersionHistory: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.VERSION_HISTORY}/${id}`)
    return response
  },

  // Restore annotation version
  restoreAnnotationVersion: async (id, versionId) => {
    const response = await api.post(`${API_ENDPOINTS.ANNOTATIONS.RESTORE_VERSION}/${id}`, { versionId })
    return response
  },

  // Get annotation diff
  getAnnotationDiff: async (id, version1, version2) => {
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.DIFF}/${id}?v1=${version1}&v2=${version2}`)
    return response
  },

  // Get annotation metadata
  getAnnotationMetadata: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.METADATA}/${id}`)
    return response
  },

  // Update annotation metadata
  updateAnnotationMetadata: async (id, metadata) => {
    const response = await api.put(`${API_ENDPOINTS.ANNOTATIONS.METADATA}/${id}`, metadata)
    return response
  },

  // Get annotation relationships
  getAnnotationRelationships: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.ANNOTATIONS.RELATIONSHIPS}/${id}`)
    return response
  },

  // Create annotation relationship
  createAnnotationRelationship: async (id, relationshipData) => {
    const response = await api.post(`${API_ENDPOINTS.ANNOTATIONS.RELATIONSHIPS}/${id}`, relationshipData)
    return response
  },

  // Delete annotation relationship
  deleteAnnotationRelationship: async (id, relationshipId) => {
    const response = await api.delete(`${API_ENDPOINTS.ANNOTATIONS.RELATIONSHIPS}/${id}/${relationshipId}`)
    return response
  }
}

export default annotationsAPI
