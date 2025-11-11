import api, { API_ENDPOINTS } from './axiosConfig'

export const articlesAPI = {
  // Get all articles with pagination and filtering
  getArticles: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ARTICLES.GET_ALL}?${queryString}`)
    return response
  },

  // Get article by ID
  getArticleById: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.ARTICLES.GET_BY_ID}/${id}`)
    return response
  },

  // Create new article
  createArticle: async (articleData) => {
    const response = await api.post(API_ENDPOINTS.ARTICLES.CREATE, articleData)
    return response
  },

  // Update article
  updateArticle: async (id, articleData) => {
    const response = await api.put(`${API_ENDPOINTS.ARTICLES.UPDATE}/${id}`, articleData)
    return response
  },

  // Delete article
  deleteArticle: async (id) => {
    const response = await api.delete(`${API_ENDPOINTS.ARTICLES.DELETE}/${id}`)
    return response
  },

  // Vote on article
  voteOnArticle: async (id, voteType) => {
    const response = await api.post(`${API_ENDPOINTS.ARTICLES.VOTE}/${id}`, { voteType })
    return response
  },

  // Flag article
  flagArticle: async (id, reason) => {
    const response = await api.post(`${API_ENDPOINTS.ARTICLES.FLAG}/${id}`, { reason })
    return response
  },

  // Get trending articles
  getTrendingArticles: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ARTICLES.TRENDING}?${queryString}`)
    return response
  },

  // Get articles by category
  getArticlesByCategory: async (category, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ARTICLES.BY_CATEGORY}/${category}?${queryString}`)
    return response
  },

  // Search articles
  searchArticles: async (query, params = {}) => {
    const searchParams = new URLSearchParams({ q: query, ...params })
    const response = await api.get(`${API_ENDPOINTS.ARTICLES.SEARCH}?${searchParams}`)
    return response
  },

  // Get related articles
  getRelatedArticles: async (id, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ARTICLES.RELATED}/${id}?${queryString}`)
    return response
  },

  // Get user's articles
  getUserArticles: async (userId, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ARTICLES.BY_USER}/${userId}?${queryString}`)
    return response
  },

  // Get source articles
  getSourceArticles: async (sourceId, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ARTICLES.BY_SOURCE}/${sourceId}?${queryString}`)
    return response
  },

  // Parse article content from URL
  parseArticleContent: async (url) => {
    const response = await api.post(API_ENDPOINTS.ARTICLES.PARSE_CONTENT, { url })
    return response
  },

  // Get article analytics
  getArticleAnalytics: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.ARTICLES.ANALYTICS}/${id}`)
    return response
  },

  // Get article history
  getArticleHistory: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.ARTICLES.HISTORY}/${id}`)
    return response
  },

  // Restore article version
  restoreArticleVersion: async (id, versionId) => {
    const response = await api.post(`${API_ENDPOINTS.ARTICLES.RESTORE_VERSION}/${id}`, { versionId })
    return response
  },

  // Get article comments
  getArticleComments: async (id, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ARTICLES.COMMENTS}/${id}?${queryString}`)
    return response
  },

  // Add comment to article
  addComment: async (id, commentData) => {
    const response = await api.post(`${API_ENDPOINTS.ARTICLES.COMMENTS}/${id}`, commentData)
    return response
  },

  // Get article annotations
  getArticleAnnotations: async (id, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ARTICLES.ANNOTATIONS}/${id}?${queryString}`)
    return response
  },

  // Get article sources
  getArticleSources: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.ARTICLES.SOURCES}/${id}`)
    return response
  },

  // Get article tags
  getArticleTags: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.ARTICLES.TAGS}/${id}`)
    return response
  },

  // Update article tags
  updateArticleTags: async (id, tags) => {
    const response = await api.put(`${API_ENDPOINTS.ARTICLES.TAGS}/${id}`, { tags })
    return response
  },

  // Get article categories
  getArticleCategories: async () => {
    const response = await api.get(API_ENDPOINTS.ARTICLES.CATEGORIES)
    return response
  },

  // Get popular tags
  getPopularTags: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ARTICLES.POPULAR_TAGS}?${queryString}`)
    return response
  },

  // Get article statistics
  getArticleStats: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.ARTICLES.STATS}/${id}`)
    return response
  },

  // Get user's reading history
  getReadingHistory: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ARTICLES.READING_HISTORY}?${queryString}`)
    return response
  },

  // Mark article as read
  markAsRead: async (id) => {
    const response = await api.post(`${API_ENDPOINTS.ARTICLES.MARK_READ}/${id}`)
    return response
  },

  // Bookmark article
  bookmarkArticle: async (id) => {
    const response = await api.post(`${API_ENDPOINTS.ARTICLES.BOOKMARK}/${id}`)
    return response
  },

  // Remove bookmark
  removeBookmark: async (id) => {
    const response = await api.delete(`${API_ENDPOINTS.ARTICLES.BOOKMARK}/${id}`)
    return response
  },

  // Get bookmarked articles
  getBookmarkedArticles: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ARTICLES.BOOKMARKED}?${queryString}`)
    return response
  },

  // Share article
  shareArticle: async (id, shareData) => {
    const response = await api.post(`${API_ENDPOINTS.ARTICLES.SHARE}/${id}`, shareData)
    return response
  },

  // Get article share statistics
  getShareStats: async (id) => {
    const response = await api.get(`${API_ENDPOINTS.ARTICLES.SHARE_STATS}/${id}`)
    return response
  },

  // Export article
  exportArticle: async (id, format = 'pdf') => {
    const response = await api.get(`${API_ENDPOINTS.ARTICLES.EXPORT}/${id}?format=${format}`, {
      responseType: 'blob'
    })
    return response
  },

  // Get article recommendations
  getRecommendations: async (id, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ARTICLES.RECOMMENDATIONS}/${id}?${queryString}`)
    return response
  },

  // Get article feed
  getArticleFeed: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ARTICLES.FEED}?${queryString}`)
    return response
  },

  // Get article timeline
  getArticleTimeline: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const response = await api.get(`${API_ENDPOINTS.ARTICLES.TIMELINE}?${queryString}`)
    return response
  }
}

export default articlesAPI
