import api, { API_ENDPOINTS } from './axiosConfig'

export const votesAPI = {
  // Get all votes with pagination and filtering
  getVotes: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.VOTES.GET_ALL}?${queryString}`)
    return response
  },

  // Get vote by ID
  getVoteById: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.VOTES.GET_BY_ID}/${id}`)
    return response
  },

  // Create new vote
  createVote: async (voteData) => {
    const response = await api.post(API_ENDPOINTS.VOTES.CREATE, voteData)
    return response
  },

  // Update vote
  updateVote: async (id, voteData) => {
    const response = await api.put(`${API_ENDPOINTS.VOTES.UPDATE}/${id}`, voteData)
    return response
  },

  // Delete vote
  deleteVote: async (id) => {
    const response = await api.delete(`${API_ENDPOINTS.VOTES.DELETE}/${id}`)
    return response
  },

  // Get votes by user
  getVotesByUser: async (userId, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.VOTES.BY_USER}/${userId}?${queryString}`)
    return response
  },

  // Get votes by article
  getVotesByArticle: async (articleId, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.VOTES.BY_ARTICLE}/${articleId}?${queryString}`)
    return response
  },

  // Get votes by annotation
  getVotesByAnnotation: async (annotationId, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.VOTES.BY_ANNOTATION}/${annotationId}?${queryString}`)
    return response
  },

  // Get votes by source
  getVotesBySource: async (sourceId, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.VOTES.BY_SOURCE}/${sourceId}?${queryString}`)
    return response
  },

  // Get vote statistics
  getVoteStats: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.VOTES.STATS}/${id}`)
    return response
  },

  // Get vote history
  getVoteHistory: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.VOTES.HISTORY}/${id}`)
    return response
  },

  // Get vote analytics
  getVoteAnalytics: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.VOTES.ANALYTICS}/${id}`)
    return response
  },

  // Get vote insights
  getVoteInsights: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.VOTES.INSIGHTS}/${id}`)
    return response
  },

  // Get vote impact score
  getVoteImpactScore: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.VOTES.IMPACT_SCORE}/${id}`)
    return response
  },

  // Get vote credibility score
  getVoteCredibilityScore: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.VOTES.CREDIBILITY_SCORE}/${id}`)
    return response
  },

  // Get vote verification status
  getVoteVerificationStatus: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.VOTES.VERIFICATION_STATUS}/${id}`)
    return response
  },

  // Update vote verification status
  updateVoteVerificationStatus: async (id, status) => {
    const response = await api.put(`${API_ENDPOINTS.VOTES.VERIFICATION_STATUS}/${id}`, { status })
    return response
  },

  // Get vote moderation history
  getVoteModerationHistory: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.VOTES.MODERATION_HISTORY}/${id}`)
    return response
  },

  // Get vote dispute history
  getVoteDisputeHistory: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.VOTES.DISPUTE_HISTORY}/${id}`)
    return response
  },

  // Dispute vote
  disputeVote: async (id, disputeData) => {
    const response = await api.post(`${API_ENDPOINTS.VOTES.DISPUTE}/${id}`, disputeData)
    return response
  },

  // Resolve vote dispute
  resolveVoteDispute: async (id, resolutionData) => {
    const response = await api.post(`${API_ENDPOINTS.VOTES.RESOLVE_DISPUTE}/${id}`, resolutionData)
    return response
  },

  // Get vote collaboration
  getVoteCollaboration: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.VOTES.COLLABORATION}/${id}`)
    return response
  },

  // Invite collaborator to vote
  inviteCollaborator: async (id, collaboratorData) => {
    const response = await api.post(`${API_ENDPOINTS.VOTES.INVITE_COLLABORATOR}/${id}`, collaboratorData)
    return response
  },

  // Remove collaborator from vote
  removeCollaborator: async (id, collaboratorId) => {
    const response = await api.delete(`${API_ENDPOINTS.VOTES.REMOVE_COLLABORATOR}/${id}/${collaboratorId}`)
    return response
  },

  // Get vote version history
  getVoteVersionHistory: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.VOTES.VERSION_HISTORY}/${id}`)
    return response
  },

  // Restore vote version
  restoreVoteVersion: async (id, versionId) => {
    const response = await api.post(`${API_ENDPOINTS.VOTES.RESTORE_VERSION}/${id}`, { versionId })
    return response
  },

  // Get vote diff
  getVoteDiff: async (id, version1, version2) => {
    const response = await api.get(`${API_ENDPOINTS.VOTES.DIFF}/${id}?v1=${version1}&v2=${version2}`)
    return response
  },

  // Get vote metadata
  getVoteMetadata: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.VOTES.METADATA}/${id}`)
    return response
  },

  // Update vote metadata
  updateVoteMetadata: async (id, metadata) => {
    const response = await api.put(`${API_ENDPOINTS.VOTES.METADATA}/${id}`, metadata)
    return response
  },

  // Get vote relationships
  getVoteRelationships: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.VOTES.RELATIONSHIPS}/${id}`)
    return response
  },

  // Create vote relationship
  createVoteRelationship: async (id, relationshipData) => {
    const response = await api.post(`${API_ENDPOINTS.VOTES.RELATIONSHIPS}/${id}`, relationshipData)
    return response
  },

  // Delete vote relationship
  deleteVoteRelationship: async (id, relationshipId) => {
    const response = await api.delete(`${API_ENDPOINTS.VOTES.RELATIONSHIPS}/${id}/${relationshipId}`)
    return response
  },

  // Get vote recommendations
  getVoteRecommendations: async (id, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.VOTES.RECOMMENDATIONS}/${id}?${queryString}`)
    return response
  },

  // Get vote feed
  getVoteFeed: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.VOTES.FEED}?${queryString}`)
    return response
  },

  // Get vote timeline
  getVoteTimeline: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.VOTES.TIMELINE}?${queryString}`)
    return response
  },

  // Export vote
  exportVote: async (id, format = 'pdf') => {
    const response = await api.get(`${API_ENDPOINTS.VOTES.EXPORT}/${id}?format=${format}`, {
      responseType: 'blob'
    })
    return response
  },

  // Get vote categories
  getVoteCategories: async () => {
    const response = await api.get(API_ENDPOINTS.VOTES.CATEGORIES)
    return response
  },

  // Get popular vote tags
  getPopularVoteTags: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.VOTES.POPULAR_TAGS}?${queryString}`)
    return response
  },

  // Get vote tags
  getVoteTags: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.VOTES.TAGS}/${id}`)
    return response
  },

  // Update vote tags
  updateVoteTags: async (id, tags) => {
    const response = await api.put(`${API_ENDPOINTS.VOTES.TAGS}/${id}`, { tags })
    return response
  },

  // Get vote comments
  getVoteComments: async (id, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.VOTES.COMMENTS}/${id}?${queryString}`)
    return response
  },

  // Add comment to vote
  addComment: async (id, commentData) => {
    const response = await api.post(`${API_ENDPOINTS.VOTES.COMMENTS}/${id}`, commentData)
    return response
  },

  // Get vote replies
  getVoteReplies: async (id, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.VOTES.REPLIES}/${id}?${queryString}`)
    return response
  },

  // Reply to vote
  replyToVote: async (id, replyData) => {
    const response = await api.post(`${API_ENDPOINTS.VOTES.REPLIES}/${id}`, replyData)
    return response
  },

  // Get vote evidence
  getVoteEvidence: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.VOTES.EVIDENCE}/${id}`)
    return response
  },

  // Add evidence to vote
  addEvidence: async (id, evidenceData) => {
    const response = await api.post(`${API_ENDPOINTS.VOTES.EVIDENCE}/${id}`, evidenceData)
    return response
  }
}

export default votesAPI
