import axios from 'axios'
import { store } from '../store/store'
import { clearAuth } from '../store/slices/authSlice'

// Create axios instance
const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const state = store.getState()
    const token = state.auth.token
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    
    return config
  },
  (error) => {
    console.error('🌐 [AXIOS] Request interceptor error:', error)
    return Promise.reject(error)
  }
)

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    const { response } = error
    
    console.error('🌐 [AXIOS] Response interceptor error:', error)
    console.error('🌐 [AXIOS] Error status:', response?.status)
    console.error('🌐 [AXIOS] Error data:', response?.data)
    
    // Handle 401 Unauthorized
    if (response?.status === 401) {
      store.dispatch(clearAuth())
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }
    
    // Handle 403 Forbidden
    if (response?.status === 403) {
      console.error('Access forbidden:', response.data)
    }
    
    // Handle 500 Server Error
    if (response?.status >= 500) {
      console.error('Server error:', response.data)
    }
    
    return Promise.reject(error)
  }
)

// API endpoints configuration
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/v1/auth/login',
    REGISTER: '/v1/auth/register',
    LOGOUT: '/v1/auth/logout',
    ME: '/v1/auth/me',
    UPDATE_PROFILE: '/v1/auth/profile',
    CHANGE_PASSWORD: '/v1/auth/change-password',
    REFRESH_TOKEN: '/v1/auth/refresh',
  },
  ARTICLES: {
    GET_ALL: '/v1/articles',
    GET_BY_ID: '/v1/articles',
    CREATE: '/v1/articles',
    UPDATE: '/v1/articles',
    DELETE: '/v1/articles',
    VOTE: '/v1/articles',
    FLAG: '/v1/articles',
    TRENDING: '/v1/articles/trending',
    BY_CATEGORY: '/v1/articles/category',
    SEARCH: '/v1/articles/search',
    RELATED: '/v1/articles',
    BY_USER: '/v1/articles/user',
    BY_SOURCE: '/v1/articles/source',
    PARSE_CONTENT: '/v1/articles/parse-content',
    ANALYTICS: '/v1/articles',
    HISTORY: '/v1/articles',
    RESTORE_VERSION: '/v1/articles',
    COMMENTS: '/v1/articles',
    ANNOTATIONS: '/v1/articles',
    SOURCES: '/v1/articles',
    TAGS: '/v1/articles',
    CATEGORIES: '/v1/articles/categories',
    POPULAR_TAGS: '/v1/articles/popular-tags',
    STATS: '/v1/articles',
    READING_HISTORY: '/v1/articles/reading-history',
    MARK_READ: '/v1/articles',
    BOOKMARK: '/v1/articles',
    BOOKMARKED: '/v1/articles/bookmarked',
    SHARE: '/v1/articles',
    SHARE_STATS: '/v1/articles',
    EXPORT: '/v1/articles',
    RECOMMENDATIONS: '/v1/articles',
    FEED: '/v1/articles/feed',
    TIMELINE: '/v1/articles/timeline',
  },
  ANNOTATIONS: {
    GET_ALL: '/v1/annotations',
    GET_BY_ID: '/v1/annotations',
    CREATE: '/v1/annotations',
    UPDATE: '/v1/annotations',
    DELETE: '/v1/annotations',
    VOTE: '/v1/annotations',
    FLAG: '/v1/annotations',
    BY_ARTICLE: '/v1/annotations/article',
    BY_USER: '/v1/annotations/user',
    STATS: '/v1/annotations',
    HISTORY: '/v1/annotations',
    EVIDENCE: '/v1/annotations',
    REPLIES: '/v1/annotations',
    TAGS: '/v1/annotations',
    CATEGORIES: '/v1/annotations/categories',
    POPULAR_TAGS: '/v1/annotations/popular-tags',
    RECOMMENDATIONS: '/v1/annotations',
    FEED: '/v1/annotations/feed',
    TIMELINE: '/v1/annotations/timeline',
    EXPORT: '/v1/annotations',
    ANALYTICS: '/v1/annotations',
    INSIGHTS: '/v1/annotations',
    IMPACT_SCORE: '/v1/annotations',
    CREDIBILITY_SCORE: '/v1/annotations',
    VERIFICATION_STATUS: '/v1/annotations',
    MODERATION_HISTORY: '/v1/annotations',
    DISPUTE_HISTORY: '/v1/annotations',
    DISPUTE: '/v1/annotations',
    RESOLVE_DISPUTE: '/v1/annotations',
    COLLABORATION: '/v1/annotations',
    INVITE_COLLABORATOR: '/v1/annotations',
    REMOVE_COLLABORATOR: '/v1/annotations',
    VERSION_HISTORY: '/v1/annotations',
    RESTORE_VERSION: '/v1/annotations',
    DIFF: '/v1/annotations',
    METADATA: '/v1/annotations',
    RELATIONSHIPS: '/v1/annotations',
  },
  VOTES: {
    GET_ALL: '/v1/votes',
    GET_BY_ID: '/v1/votes',
    CREATE: '/v1/votes',
    UPDATE: '/v1/votes',
    DELETE: '/v1/votes',
    BY_USER: '/v1/votes/user',
    BY_ARTICLE: '/v1/votes/article',
    BY_ANNOTATION: '/v1/votes/annotation',
    BY_SOURCE: '/v1/votes/source',
    STATS: '/v1/votes',
    HISTORY: '/v1/votes',
    ANALYTICS: '/v1/votes',
    INSIGHTS: '/v1/votes',
    IMPACT_SCORE: '/v1/votes',
    CREDIBILITY_SCORE: '/v1/votes',
    VERIFICATION_STATUS: '/v1/votes',
    MODERATION_HISTORY: '/v1/votes',
    DISPUTE_HISTORY: '/v1/votes',
    DISPUTE: '/v1/votes',
    RESOLVE_DISPUTE: '/v1/votes',
    COLLABORATION: '/v1/votes',
    INVITE_COLLABORATOR: '/v1/votes',
    REMOVE_COLLABORATOR: '/v1/votes',
    VERSION_HISTORY: '/v1/votes',
    RESTORE_VERSION: '/v1/votes',
    DIFF: '/v1/votes',
    METADATA: '/v1/votes',
    RELATIONSHIPS: '/v1/votes',
    RECOMMENDATIONS: '/v1/votes',
    FEED: '/v1/votes/feed',
    TIMELINE: '/v1/votes/timeline',
    EXPORT: '/v1/votes',
    CATEGORIES: '/v1/votes/categories',
    POPULAR_TAGS: '/v1/votes/popular-tags',
    TAGS: '/v1/votes',
    COMMENTS: '/v1/votes',
    REPLIES: '/v1/votes',
    EVIDENCE: '/v1/votes',
  },
  SOURCES: {
    GET_ALL: '/v1/sources',
    GET_BY_ID: '/v1/sources',
    CREATE: '/v1/sources',
    UPDATE: '/v1/sources',
    DELETE: '/v1/sources',
    RATE: '/v1/sources',
    FLAG: '/v1/sources',
    BY_CATEGORY: '/v1/sources/category',
    BY_RELIABILITY: '/v1/sources/reliability',
    STATS: '/v1/sources',
    RELIABILITY_SCORE: '/v1/sources',
    VERIFICATION_STATUS: '/v1/sources',
    CATEGORIES: '/v1/sources/categories',
    POPULAR_TAGS: '/v1/sources/popular-tags',
    RECOMMENDATIONS: '/v1/sources',
    FEED: '/v1/sources/feed',
    TIMELINE: '/v1/sources/timeline',
    EXPORT: '/v1/sources',
    ANALYTICS: '/v1/sources',
    INSIGHTS: '/v1/sources',
    IMPACT_SCORE: '/v1/sources',
    CREDIBILITY_SCORE: '/v1/sources',
    MODERATION_HISTORY: '/v1/sources',
    DISPUTE_HISTORY: '/v1/sources',
    DISPUTE: '/v1/sources',
    RESOLVE_DISPUTE: '/v1/sources',
    COLLABORATION: '/v1/sources',
    INVITE_COLLABORATOR: '/v1/sources',
    REMOVE_COLLABORATOR: '/v1/sources',
    VERSION_HISTORY: '/v1/sources',
    RESTORE_VERSION: '/v1/sources',
    DIFF: '/v1/sources',
    METADATA: '/v1/sources',
    RELATIONSHIPS: '/v1/sources',
  },
  SUBSCRIPTIONS: {
    GET_ALL: '/v1/subscriptions',
    GET_BY_ID: '/v1/subscriptions',
    CREATE: '/v1/subscriptions',
    UPDATE: '/v1/subscriptions',
    DELETE: '/v1/subscriptions',
    BY_USER: '/v1/subscriptions/user',
    BY_CATEGORY: '/v1/subscriptions/category',
    BY_KEYWORD: '/v1/subscriptions/keyword',
    STATS: '/v1/subscriptions',
    HISTORY: '/v1/subscriptions',
    ANALYTICS: '/v1/subscriptions',
    INSIGHTS: '/v1/subscriptions',
    IMPACT_SCORE: '/v1/subscriptions',
    CREDIBILITY_SCORE: '/v1/subscriptions',
    VERIFICATION_STATUS: '/v1/subscriptions',
    MODERATION_HISTORY: '/v1/subscriptions',
    DISPUTE_HISTORY: '/v1/subscriptions',
    DISPUTE: '/v1/subscriptions',
    RESOLVE_DISPUTE: '/v1/subscriptions',
    COLLABORATION: '/v1/subscriptions',
    INVITE_COLLABORATOR: '/v1/subscriptions',
    REMOVE_COLLABORATOR: '/v1/subscriptions',
    VERSION_HISTORY: '/v1/subscriptions',
    RESTORE_VERSION: '/v1/subscriptions',
    DIFF: '/v1/subscriptions',
    METADATA: '/v1/subscriptions',
    RELATIONSHIPS: '/v1/subscriptions',
    RECOMMENDATIONS: '/v1/subscriptions',
    FEED: '/v1/subscriptions/feed',
    TIMELINE: '/v1/subscriptions/timeline',
    EXPORT: '/v1/subscriptions',
    CATEGORIES: '/v1/subscriptions/categories',
    POPULAR_TAGS: '/v1/subscriptions/popular-tags',
    TAGS: '/v1/subscriptions',
    COMMENTS: '/v1/subscriptions',
    REPLIES: '/v1/subscriptions',
    EVIDENCE: '/v1/subscriptions',
  },
  NOTIFICATIONS: {
    GET_ALL: '/v1/notifications',
    GET_BY_ID: '/v1/notifications',
    CREATE: '/v1/notifications',
    UPDATE: '/v1/notifications',
    DELETE: '/v1/notifications',
    MARK_READ: '/v1/notifications',
    MARK_ALL_READ: '/v1/notifications/mark-all-read',
    BY_USER: '/v1/notifications/user',
    BY_TYPE: '/v1/notifications/type',
    UNREAD_COUNT: '/v1/notifications/unread-count',
    STATS: '/v1/notifications',
    HISTORY: '/v1/notifications',
    ANALYTICS: '/v1/notifications',
    INSIGHTS: '/v1/notifications',
    IMPACT_SCORE: '/v1/notifications',
    CREDIBILITY_SCORE: '/v1/notifications',
    VERIFICATION_STATUS: '/v1/notifications',
    MODERATION_HISTORY: '/v1/notifications',
    DISPUTE_HISTORY: '/v1/notifications',
    DISPUTE: '/v1/notifications',
    RESOLVE_DISPUTE: '/v1/notifications',
    COLLABORATION: '/v1/notifications',
    INVITE_COLLABORATOR: '/v1/notifications',
    REMOVE_COLLABORATOR: '/v1/notifications',
    VERSION_HISTORY: '/v1/notifications',
    RESTORE_VERSION: '/v1/notifications',
    DIFF: '/v1/notifications',
    METADATA: '/v1/notifications',
    RELATIONSHIPS: '/v1/notifications',
    RECOMMENDATIONS: '/v1/notifications',
    FEED: '/v1/notifications/feed',
    TIMELINE: '/v1/notifications/timeline',
    EXPORT: '/v1/notifications',
    CATEGORIES: '/v1/notifications/categories',
    POPULAR_TAGS: '/v1/notifications/popular-tags',
    TAGS: '/v1/notifications',
    COMMENTS: '/v1/notifications',
    REPLIES: '/v1/notifications',
    EVIDENCE: '/v1/notifications',
  },
  ADMIN: {
    DASHBOARD: '/admin/dashboard',
    USERS: {
      GET_ALL: '/admin/users',
      GET_BY_ID: '/admin/users',
      UPDATE_ROLE: '/admin/users',
      TOGGLE_STATUS: '/admin/users',
      DELETE: '/admin/users',
    },
    MODERATION: {
      QUEUE: '/admin/moderation',
      PENDING_ARTICLES: '/admin/moderation/pending-articles',
      PENDING_ANNOTATIONS: '/admin/moderation/pending-annotations',
      FLAGGED_ARTICLES: '/admin/moderation/flagged-articles',
      FLAGGED_ANNOTATIONS: '/admin/moderation/flagged-annotations',
      FLAGGED_SOURCES: '/admin/moderation/flagged-sources',
      APPROVE_ARTICLE: '/admin/moderation/approve-article',
      REJECT_ARTICLE: '/admin/moderation/reject-article',
      APPROVE_ANNOTATION: '/admin/moderation/approve-annotation',
      REJECT_ANNOTATION: '/admin/moderation/reject-annotation',
      VERIFY_SOURCE: '/admin/moderation/verify-source',
    },
    ANALYTICS: {
      SYSTEM: '/admin/analytics',
      USER_GROWTH: '/admin/analytics/user-growth',
      ARTICLE_GROWTH: '/admin/analytics/article-growth',
      ANNOTATION_GROWTH: '/admin/analytics/annotation-growth',
      SOURCE_GROWTH: '/admin/analytics/source-growth',
      USER_ACTIVITY: '/admin/analytics/user-activity',
      PERFORMANCE: '/admin/analytics/performance',
      ERROR_LOGS: '/admin/analytics/error-logs',
      SECURITY_LOGS: '/admin/analytics/security-logs',
      AUDIT_LOGS: '/admin/analytics/audit-logs',
    },
    NOTIFICATIONS: {
      SEND_SYSTEM: '/admin/notifications/send-system',
    },
    HEALTH: {
      SYSTEM: '/admin/health',
      DATABASE: '/admin/health/database',
      API: '/admin/health/api',
      CACHE: '/admin/health/cache',
      QUEUE: '/admin/health/queue',
      STORAGE: '/admin/health/storage',
      EXTERNAL_SERVICES: '/admin/health/external-services',
    },
    BACKUP: {
      STATUS: '/admin/backup/status',
      CREATE: '/admin/backup/create',
      RESTORE: '/admin/backup/restore',
      HISTORY: '/admin/backup/history',
      DOWNLOAD: '/admin/backup/download',
    },
    CONFIG: {
      SYSTEM: '/admin/config/system',
      FEATURE_FLAGS: '/admin/config/feature-flags',
      RATE_LIMITS: '/admin/config/rate-limits',
      EMAIL: '/admin/config/email',
      TEST_EMAIL: '/admin/config/test-email',
      WEBHOOKS: '/admin/config/webhooks',
      TEST_WEBHOOK: '/admin/config/test-webhook',
    },
    MAINTENANCE: {
      STATUS: '/admin/maintenance/status',
      ENABLE: '/admin/maintenance/enable',
      DISABLE: '/admin/maintenance/disable',
      SCHEDULE: '/admin/maintenance/schedule',
    },
  },
}

// Helper function to build query parameters
export const buildQueryParams = (params) => {
  const queryString = new URLSearchParams()
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      if (Array.isArray(value)) {
        value.forEach(item => queryString.append(key, item))
      } else {
        queryString.append(key, value)
      }
    }
  })
  
  return queryString.toString()
}

// Helper function to handle API errors
export const handleApiError = (error) => {
  if (error.response) {
    // Server responded with error status
    const { status, data } = error.response
    return {
      status,
      message: data.message || data.error || 'An error occurred',
      details: data.details || data.errors || null,
    }
  } else if (error.request) {
    // Request was made but no response received
    return {
      status: 0,
      message: 'No response from server. Please check your connection.',
      details: null,
    }
  } else {
    // Something else happened
    return {
      status: 0,
      message: error.message || 'An unexpected error occurred',
      details: null,
    }
  }
}

export default api
