import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { notificationsAPI } from '../../api/notificationsAPI'

// Async thunks
export const fetchNotifications = createAsyncThunk(
  'notifications/fetchNotifications',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotifications(params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notifications')
    }
  }
)

export const fetchNotificationById = createAsyncThunk(
  'notifications/fetchNotificationById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotificationById(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notification')
    }
  }
)

export const createNotification = createAsyncThunk(
  'notifications/createNotification',
  async (notificationData, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.createNotification(notificationData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create notification')
    }
  }
)

export const updateNotification = createAsyncThunk(
  'notifications/updateNotification',
  async ({ id, notificationData }, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.updateNotification(id, notificationData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update notification')
    }
  }
)

export const deleteNotification = createAsyncThunk(
  'notifications/deleteNotification',
  async (id, { rejectWithValue }) => {
    try {
      await notificationsAPI.deleteNotification(id)
      return id
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete notification')
    }
  }
)

export const markNotificationAsRead = createAsyncThunk(
  'notifications/markNotificationAsRead',
  async (id, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.markAsRead(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to mark notification as read')
    }
  }
)

export const markAllNotificationsAsRead = createAsyncThunk(
  'notifications/markAllNotificationsAsRead',
  async (_, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.markAllAsRead()
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to mark all notifications as read')
    }
  }
)

export const fetchNotificationsByUser = createAsyncThunk(
  'notifications/fetchNotificationsByUser',
  async ({ userId, params = {} }, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotificationsByUser(userId, params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch user notifications')
    }
  }
)

export const fetchNotificationsByType = createAsyncThunk(
  'notifications/fetchNotificationsByType',
  async ({ type, params = {} }, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotificationsByType(type, params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notifications by type')
    }
  }
)

export const fetchUnreadCount = createAsyncThunk(
  'notifications/fetchUnreadCount',
  async (_, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getUnreadCount()
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch unread count')
    }
  }
)

export const fetchNotificationStats = createAsyncThunk(
  'notifications/fetchNotificationStats',
  async (id, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotificationStats(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notification stats')
    }
  }
)

export const fetchNotificationHistory = createAsyncThunk(
  'notifications/fetchNotificationHistory',
  async (id, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotificationHistory(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notification history')
    }
  }
)

export const fetchNotificationAnalytics = createAsyncThunk(
  'notifications/fetchNotificationAnalytics',
  async (id, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotificationAnalytics(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notification analytics')
    }
  }
)

export const fetchNotificationInsights = createAsyncThunk(
  'notifications/fetchNotificationInsights',
  async (id, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotificationInsights(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notification insights')
    }
  }
)

export const fetchNotificationImpactScore = createAsyncThunk(
  'notifications/fetchNotificationImpactScore',
  async (id, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotificationImpactScore(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notification impact score')
    }
  }
)

export const fetchNotificationCredibilityScore = createAsyncThunk(
  'notifications/fetchNotificationCredibilityScore',
  async (id, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotificationCredibilityScore(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notification credibility score')
    }
  }
)

export const fetchNotificationVerificationStatus = createAsyncThunk(
  'notifications/fetchNotificationVerificationStatus',
  async (id, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotificationVerificationStatus(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notification verification status')
    }
  }
)

export const updateNotificationVerificationStatus = createAsyncThunk(
  'notifications/updateNotificationVerificationStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.updateNotificationVerificationStatus(id, status)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update notification verification status')
    }
  }
)

export const fetchNotificationModerationHistory = createAsyncThunk(
  'notifications/fetchNotificationModerationHistory',
  async (id, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotificationModerationHistory(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notification moderation history')
    }
  }
)

export const fetchNotificationDisputeHistory = createAsyncThunk(
  'notifications/fetchNotificationDisputeHistory',
  async (id, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotificationDisputeHistory(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notification dispute history')
    }
  }
)

export const disputeNotification = createAsyncThunk(
  'notifications/disputeNotification',
  async ({ id, disputeData }, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.disputeNotification(id, disputeData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to dispute notification')
    }
  }
)

export const resolveNotificationDispute = createAsyncThunk(
  'notifications/resolveNotificationDispute',
  async ({ id, resolutionData }, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.resolveNotificationDispute(id, resolutionData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to resolve notification dispute')
    }
  }
)

export const fetchNotificationCollaboration = createAsyncThunk(
  'notifications/fetchNotificationCollaboration',
  async (id, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotificationCollaboration(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notification collaboration')
    }
  }
)

export const inviteNotificationCollaborator = createAsyncThunk(
  'notifications/inviteNotificationCollaborator',
  async ({ id, collaboratorData }, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.inviteCollaborator(id, collaboratorData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to invite notification collaborator')
    }
  }
)

export const removeNotificationCollaborator = createAsyncThunk(
  'notifications/removeNotificationCollaborator',
  async ({ id, collaboratorId }, { rejectWithValue }) => {
    try {
      await notificationsAPI.removeCollaborator(id, collaboratorId)
      return { id, collaboratorId }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to remove notification collaborator')
    }
  }
)

export const fetchNotificationVersionHistory = createAsyncThunk(
  'notifications/fetchNotificationVersionHistory',
  async (id, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotificationVersionHistory(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notification version history')
    }
  }
)

export const restoreNotificationVersion = createAsyncThunk(
  'notifications/restoreNotificationVersion',
  async ({ id, versionId }, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.restoreNotificationVersion(id, versionId)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to restore notification version')
    }
  }
)

export const fetchNotificationDiff = createAsyncThunk(
  'notifications/fetchNotificationDiff',
  async ({ id, version1, version2 }, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotificationDiff(id, version1, version2)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notification diff')
    }
  }
)

export const fetchNotificationMetadata = createAsyncThunk(
  'notifications/fetchNotificationMetadata',
  async (id, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotificationMetadata(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notification metadata')
    }
  }
)

export const updateNotificationMetadata = createAsyncThunk(
  'notifications/updateNotificationMetadata',
  async ({ id, metadata }, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.updateNotificationMetadata(id, metadata)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update notification metadata')
    }
  }
)

export const fetchNotificationRelationships = createAsyncThunk(
  'notifications/fetchNotificationRelationships',
  async (id, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotificationRelationships(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notification relationships')
    }
  }
)

export const createNotificationRelationship = createAsyncThunk(
  'notifications/createNotificationRelationship',
  async ({ id, relationshipData }, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.createNotificationRelationship(id, relationshipData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create notification relationship')
    }
  }
)

export const deleteNotificationRelationship = createAsyncThunk(
  'notifications/deleteNotificationRelationship',
  async ({ id, relationshipId }, { rejectWithValue }) => {
    try {
      await notificationsAPI.deleteNotificationRelationship(id, relationshipId)
      return { id, relationshipId }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete notification relationship')
    }
  }
)

export const fetchNotificationRecommendations = createAsyncThunk(
  'notifications/fetchNotificationRecommendations',
  async ({ id, params = {} }, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotificationRecommendations(id, params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notification recommendations')
    }
  }
)

export const fetchNotificationFeed = createAsyncThunk(
  'notifications/fetchNotificationFeed',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotificationFeed(params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notification feed')
    }
  }
)

export const fetchNotificationTimeline = createAsyncThunk(
  'notifications/fetchNotificationTimeline',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotificationTimeline(params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notification timeline')
    }
  }
)

export const exportNotification = createAsyncThunk(
  'notifications/exportNotification',
  async ({ id, format = 'pdf' }, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.exportNotification(id, format)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to export notification')
    }
  }
)

export const fetchNotificationCategories = createAsyncThunk(
  'notifications/fetchNotificationCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotificationCategories()
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notification categories')
    }
  }
)

export const fetchPopularNotificationTags = createAsyncThunk(
  'notifications/fetchPopularNotificationTags',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getPopularNotificationTags(params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch popular notification tags')
    }
  }
)

export const fetchNotificationTags = createAsyncThunk(
  'notifications/fetchNotificationTags',
  async (id, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotificationTags(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notification tags')
    }
  }
)

export const updateNotificationTags = createAsyncThunk(
  'notifications/updateNotificationTags',
  async ({ id, tags }, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.updateNotificationTags(id, tags)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update notification tags')
    }
  }
)

export const fetchNotificationComments = createAsyncThunk(
  'notifications/fetchNotificationComments',
  async ({ id, params = {} }, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotificationComments(id, params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notification comments')
    }
  }
)

export const addNotificationComment = createAsyncThunk(
  'notifications/addNotificationComment',
  async ({ id, commentData }, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.addComment(id, commentData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add notification comment')
    }
  }
)

export const fetchNotificationReplies = createAsyncThunk(
  'notifications/fetchNotificationReplies',
  async ({ id, params = {} }, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotificationReplies(id, params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notification replies')
    }
  }
)

export const replyToNotification = createAsyncThunk(
  'notifications/replyToNotification',
  async ({ id, replyData }, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.replyToNotification(id, replyData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to reply to notification')
    }
  }
)

export const fetchNotificationEvidence = createAsyncThunk(
  'notifications/fetchNotificationEvidence',
  async (id, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.getNotificationEvidence(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch notification evidence')
    }
  }
)

export const addNotificationEvidence = createAsyncThunk(
  'notifications/addNotificationEvidence',
  async ({ id, evidenceData }, { rejectWithValue }) => {
    try {
      const response = await notificationsAPI.addEvidence(id, evidenceData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add notification evidence')
    }
  }
)

const initialState = {
  notifications: [],
  currentNotification: null,
  userNotifications: [],
  typeNotifications: [],
  unreadCount: 0,
  notificationStats: {},
  notificationHistories: {},
  notificationAnalytics: {},
  notificationInsights: {},
  notificationImpactScores: {},
  notificationCredibilityScores: {},
  notificationVerificationStatuses: {},
  notificationModerationHistories: {},
  notificationDisputeHistories: {},
  notificationCollaborations: {},
  notificationVersionHistories: {},
  notificationDiffs: {},
  notificationMetadata: {},
  notificationRelationships: {},
  notificationRecommendations: [],
  notificationFeed: [],
  notificationTimeline: [],
  notificationCategories: [],
  popularNotificationTags: [],
  notificationTags: {},
  notificationComments: {},
  notificationReplies: {},
  notificationEvidence: {},
  isLoading: false,
  isCreating: false,
  isUpdating: false,
  isDeleting: false,
  error: null,
  pagination: {
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
  },
  filters: {
    type: '',
    user: '',
    read: '',
    search: '',
    sort: 'recent',
  },
}

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    clearCurrentNotification: (state) => {
      state.currentNotification = null
    },
    clearUserNotifications: (state) => {
      state.userNotifications = []
    },
    clearTypeNotifications: (state) => {
      state.typeNotifications = []
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
      state.pagination.page = 1 // Reset to first page when filters change
    },
    clearFilters: (state) => {
      state.filters = {
        type: '',
        user: '',
        read: '',
        search: '',
        sort: 'recent',
      }
      state.pagination.page = 1
    },
    setPage: (state, action) => {
      state.pagination.page = action.payload
    },
    updateNotificationInList: (state, action) => {
      const index = state.notifications.findIndex(notification => notification._id === action.payload._id)
      if (index !== -1) {
        state.notifications[index] = action.payload
      }
    },
    removeNotificationFromList: (state, action) => {
      state.notifications = state.notifications.filter(notification => notification._id !== action.payload)
    },
    setNotificationVerificationStatus: (state, action) => {
      const { notificationId, status } = action.payload
      state.notificationVerificationStatuses[notificationId] = status
      
      // Update the notification in the list if it exists
      const notificationIndex = state.notifications.findIndex(notification => notification._id === notificationId)
      if (notificationIndex !== -1) {
        state.notifications[notificationIndex].verificationStatus = status
      }
    },
    addNotification: (state, action) => {
      state.notifications.unshift(action.payload)
      state.unreadCount += 1
    },
    markNotificationAsReadInState: (state, action) => {
      const notificationId = action.payload
      const notification = state.notifications.find(n => n._id === notificationId)
      if (notification && !notification.read) {
        notification.read = true
        state.unreadCount = Math.max(0, state.unreadCount - 1)
      }
    },
    markAllNotificationsAsReadInState: (state) => {
      state.notifications.forEach(notification => {
        notification.read = true
      })
      state.unreadCount = 0
    },
  },
  extraReducers: (builder) => {
    // Fetch notifications
    builder
      .addCase(fetchNotifications.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.isLoading = false
        state.notifications = action.payload.data || []
        state.pagination = action.payload.pagination || state.pagination
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })

    // Fetch notification by ID
    builder
      .addCase(fetchNotificationById.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchNotificationById.fulfilled, (state, action) => {
        state.isLoading = false
        state.currentNotification = action.payload.data || null
      })
      .addCase(fetchNotificationById.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })

    // Create notification
    builder
      .addCase(createNotification.pending, (state) => {
        state.isCreating = true
        state.error = null
      })
      .addCase(createNotification.fulfilled, (state, action) => {
        state.isCreating = false
        state.notifications.unshift(action.payload.data)
        state.pagination.total += 1
        if (!action.payload.data.read) {
          state.unreadCount += 1
        }
      })
      .addCase(createNotification.rejected, (state, action) => {
        state.isCreating = false
        state.error = action.payload
      })

    // Update notification
    builder
      .addCase(updateNotification.pending, (state) => {
        state.isUpdating = true
        state.error = null
      })
      .addCase(updateNotification.fulfilled, (state, action) => {
        state.isUpdating = false
        const updatedNotification = action.payload.data
        state.currentNotification = updatedNotification
        
        // Update in notifications list
        const index = state.notifications.findIndex(notification => notification._id === updatedNotification._id)
        if (index !== -1) {
          state.notifications[index] = updatedNotification
        }
      })
      .addCase(updateNotification.rejected, (state, action) => {
        state.isUpdating = false
        state.error = action.payload
      })

    // Delete notification
    builder
      .addCase(deleteNotification.pending, (state) => {
        state.isDeleting = true
        state.error = null
      })
      .addCase(deleteNotification.fulfilled, (state, action) => {
        state.isDeleting = false
        const deletedId = action.payload
        const deletedNotification = state.notifications.find(n => n._id === deletedId)
        
        state.notifications = state.notifications.filter(notification => notification._id !== deletedId)
        state.pagination.total -= 1
        
        if (state.currentNotification && state.currentNotification._id === deletedId) {
          state.currentNotification = null
        }
        
        // Update unread count if deleted notification was unread
        if (deletedNotification && !deletedNotification.read) {
          state.unreadCount = Math.max(0, state.unreadCount - 1)
        }
      })
      .addCase(deleteNotification.rejected, (state, action) => {
        state.isDeleting = false
        state.error = action.payload
      })

    // Mark notification as read
    builder
      .addCase(markNotificationAsRead.fulfilled, (state, action) => {
        const updatedNotification = action.payload.data
        state.currentNotification = updatedNotification
        
        // Update in notifications list
        const index = state.notifications.findIndex(notification => notification._id === updatedNotification._id)
        if (index !== -1) {
          state.notifications[index] = updatedNotification
        }
        
        // Update unread count
        if (!updatedNotification.read) {
          state.unreadCount = Math.max(0, state.unreadCount - 1)
        }
      })

    // Mark all notifications as read
    builder
      .addCase(markAllNotificationsAsRead.fulfilled, (state) => {
        state.notifications.forEach(notification => {
          notification.read = true
        })
        state.unreadCount = 0
      })

    // Fetch notifications by user
    builder
      .addCase(fetchNotificationsByUser.fulfilled, (state, action) => {
        state.userNotifications = action.payload.data || []
      })

    // Fetch notifications by type
    builder
      .addCase(fetchNotificationsByType.fulfilled, (state, action) => {
        state.typeNotifications = action.payload.data || []
      })

    // Fetch unread count
    builder
      .addCase(fetchUnreadCount.fulfilled, (state, action) => {
        state.unreadCount = action.payload.data?.count || 0
      })

    // Fetch notification stats
    builder
      .addCase(fetchNotificationStats.fulfilled, (state, action) => {
        const { notificationId, stats } = action.payload.data
        state.notificationStats[notificationId] = stats
      })

    // Fetch notification history
    builder
      .addCase(fetchNotificationHistory.fulfilled, (state, action) => {
        const { notificationId, history } = action.payload.data
        state.notificationHistories[notificationId] = history
      })

    // Fetch notification analytics
    builder
      .addCase(fetchNotificationAnalytics.fulfilled, (state, action) => {
        const { notificationId, analytics } = action.payload.data
        state.notificationAnalytics[notificationId] = analytics
      })

    // Fetch notification insights
    builder
      .addCase(fetchNotificationInsights.fulfilled, (state, action) => {
        const { notificationId, insights } = action.payload.data
        state.notificationInsights[notificationId] = insights
      })

    // Fetch notification impact score
    builder
      .addCase(fetchNotificationImpactScore.fulfilled, (state, action) => {
        const { notificationId, score } = action.payload.data
        state.notificationImpactScores[notificationId] = score
      })

    // Fetch notification credibility score
    builder
      .addCase(fetchNotificationCredibilityScore.fulfilled, (state, action) => {
        const { notificationId, score } = action.payload.data
        state.notificationCredibilityScores[notificationId] = score
      })

    // Fetch notification verification status
    builder
      .addCase(fetchNotificationVerificationStatus.fulfilled, (state, action) => {
        const { notificationId, status } = action.payload.data
        state.notificationVerificationStatuses[notificationId] = status
      })

    // Update notification verification status
    builder
      .addCase(updateNotificationVerificationStatus.fulfilled, (state, action) => {
        const { notificationId, status } = action.payload.data
        state.notificationVerificationStatuses[notificationId] = status
      })

    // Fetch notification moderation history
    builder
      .addCase(fetchNotificationModerationHistory.fulfilled, (state, action) => {
        const { notificationId, history } = action.payload.data
        state.notificationModerationHistories[notificationId] = history
      })

    // Fetch notification dispute history
    builder
      .addCase(fetchNotificationDisputeHistory.fulfilled, (state, action) => {
        const { notificationId, history } = action.payload.data
        state.notificationDisputeHistories[notificationId] = history
      })

    // Dispute notification
    builder
      .addCase(disputeNotification.fulfilled, (state, action) => {
        const updatedNotification = action.payload.data
        state.currentNotification = updatedNotification
        
        // Update in notifications list
        const index = state.notifications.findIndex(notification => notification._id === updatedNotification._id)
        if (index !== -1) {
          state.notifications[index] = updatedNotification
        }
      })

    // Resolve notification dispute
    builder
      .addCase(resolveNotificationDispute.fulfilled, (state, action) => {
        const updatedNotification = action.payload.data
        state.currentNotification = updatedNotification
        
        // Update in notifications list
        const index = state.notifications.findIndex(notification => notification._id === updatedNotification._id)
        if (index !== -1) {
          state.notifications[index] = updatedNotification
        }
      })

    // Fetch notification collaboration
    builder
      .addCase(fetchNotificationCollaboration.fulfilled, (state, action) => {
        const { notificationId, collaboration } = action.payload.data
        state.notificationCollaborations[notificationId] = collaboration
      })

    // Invite notification collaborator
    builder
      .addCase(inviteNotificationCollaborator.fulfilled, (state, action) => {
        const { notificationId, collaboration } = action.payload.data
        state.notificationCollaborations[notificationId] = collaboration
      })

    // Remove notification collaborator
    builder
      .addCase(removeNotificationCollaborator.fulfilled, (state, action) => {
        const { notificationId, collaboration } = action.payload.data
        state.notificationCollaborations[notificationId] = collaboration
      })

    // Fetch notification version history
    builder
      .addCase(fetchNotificationVersionHistory.fulfilled, (state, action) => {
        const { notificationId, history } = action.payload.data
        state.notificationVersionHistories[notificationId] = history
      })

    // Restore notification version
    builder
      .addCase(restoreNotificationVersion.fulfilled, (state, action) => {
        const updatedNotification = action.payload.data
        state.currentNotification = updatedNotification
        
        // Update in notifications list
        const index = state.notifications.findIndex(notification => notification._id === updatedNotification._id)
        if (index !== -1) {
          state.notifications[index] = updatedNotification
        }
      })

    // Fetch notification diff
    builder
      .addCase(fetchNotificationDiff.fulfilled, (state, action) => {
        const { notificationId, diff } = action.payload.data
        state.notificationDiffs[notificationId] = diff
      })

    // Fetch notification metadata
    builder
      .addCase(fetchNotificationMetadata.fulfilled, (state, action) => {
        const { notificationId, metadata } = action.payload.data
        state.notificationMetadata[notificationId] = metadata
      })

    // Update notification metadata
    builder
      .addCase(updateNotificationMetadata.fulfilled, (state, action) => {
        const { notificationId, metadata } = action.payload.data
        state.notificationMetadata[notificationId] = metadata
      })

    // Fetch notification relationships
    builder
      .addCase(fetchNotificationRelationships.fulfilled, (state, action) => {
        const { notificationId, relationships } = action.payload.data
        state.notificationRelationships[notificationId] = relationships
      })

    // Create notification relationship
    builder
      .addCase(createNotificationRelationship.fulfilled, (state, action) => {
        const { notificationId, relationships } = action.payload.data
        state.notificationRelationships[notificationId] = relationships
      })

    // Delete notification relationship
    builder
      .addCase(deleteNotificationRelationship.fulfilled, (state, action) => {
        const { notificationId, relationships } = action.payload.data
        state.notificationRelationships[notificationId] = relationships
      })

    // Fetch notification recommendations
    builder
      .addCase(fetchNotificationRecommendations.fulfilled, (state, action) => {
        state.notificationRecommendations = action.payload.data || []
      })

    // Fetch notification feed
    builder
      .addCase(fetchNotificationFeed.fulfilled, (state, action) => {
        state.notificationFeed = action.payload.data || []
      })

    // Fetch notification timeline
    builder
      .addCase(fetchNotificationTimeline.fulfilled, (state, action) => {
        state.notificationTimeline = action.payload.data || []
      })

    // Fetch notification categories
    builder
      .addCase(fetchNotificationCategories.fulfilled, (state, action) => {
        state.notificationCategories = action.payload.data || []
      })

    // Fetch popular notification tags
    builder
      .addCase(fetchPopularNotificationTags.fulfilled, (state, action) => {
        state.popularNotificationTags = action.payload.data || []
      })

    // Fetch notification tags
    builder
      .addCase(fetchNotificationTags.fulfilled, (state, action) => {
        const { notificationId, tags } = action.payload.data
        state.notificationTags[notificationId] = tags
      })

    // Update notification tags
    builder
      .addCase(updateNotificationTags.fulfilled, (state, action) => {
        const { notificationId, tags } = action.payload.data
        state.notificationTags[notificationId] = tags
      })

    // Fetch notification comments
    builder
      .addCase(fetchNotificationComments.fulfilled, (state, action) => {
        const { notificationId, comments } = action.payload.data
        state.notificationComments[notificationId] = comments
      })

    // Add notification comment
    builder
      .addCase(addNotificationComment.fulfilled, (state, action) => {
        const { notificationId, comments } = action.payload.data
        state.notificationComments[notificationId] = comments
      })

    // Fetch notification replies
    builder
      .addCase(fetchNotificationReplies.fulfilled, (state, action) => {
        const { notificationId, replies } = action.payload.data
        state.notificationReplies[notificationId] = replies
      })

    // Reply to notification
    builder
      .addCase(replyToNotification.fulfilled, (state, action) => {
        const { notificationId, replies } = action.payload.data
        state.notificationReplies[notificationId] = replies
      })

    // Fetch notification evidence
    builder
      .addCase(fetchNotificationEvidence.fulfilled, (state, action) => {
        const { notificationId, evidence } = action.payload.data
        state.notificationEvidence[notificationId] = evidence
      })

    // Add notification evidence
    builder
      .addCase(addNotificationEvidence.fulfilled, (state, action) => {
        const { notificationId, evidence } = action.payload.data
        state.notificationEvidence[notificationId] = evidence
      })
  },
})

export const {
  clearError,
  clearCurrentNotification,
  clearUserNotifications,
  clearTypeNotifications,
  setFilters,
  clearFilters,
  setPage,
  updateNotificationInList,
  removeNotificationFromList,
  setNotificationVerificationStatus,
  addNotification,
  markNotificationAsReadInState,
  markAllNotificationsAsReadInState,
} = notificationsSlice.actions

// Selectors
export const selectNotifications = (state) => state.notifications.notifications
export const selectCurrentNotification = (state) => state.notifications.currentNotification
export const selectUserNotifications = (state) => state.notifications.userNotifications
export const selectTypeNotifications = (state) => state.notifications.typeNotifications
export const selectUnreadCount = (state) => state.notifications.unreadCount
export const selectNotificationStats = (state) => state.notifications.notificationStats
export const selectNotificationHistories = (state) => state.notifications.notificationHistories
export const selectNotificationAnalytics = (state) => state.notifications.notificationAnalytics
export const selectNotificationInsights = (state) => state.notifications.notificationInsights
export const selectNotificationImpactScores = (state) => state.notifications.notificationImpactScores
export const selectNotificationCredibilityScores = (state) => state.notifications.notificationCredibilityScores
export const selectNotificationVerificationStatuses = (state) => state.notifications.notificationVerificationStatuses
export const selectNotificationModerationHistories = (state) => state.notifications.notificationModerationHistories
export const selectNotificationDisputeHistories = (state) => state.notifications.notificationDisputeHistories
export const selectNotificationCollaborations = (state) => state.notifications.notificationCollaborations
export const selectNotificationVersionHistories = (state) => state.notifications.notificationVersionHistories
export const selectNotificationDiffs = (state) => state.notifications.notificationDiffs
export const selectNotificationMetadata = (state) => state.notifications.notificationMetadata
export const selectNotificationRelationships = (state) => state.notifications.notificationRelationships
export const selectNotificationRecommendations = (state) => state.notifications.notificationRecommendations
export const selectNotificationFeed = (state) => state.notifications.notificationFeed
export const selectNotificationTimeline = (state) => state.notifications.notificationTimeline
export const selectNotificationCategories = (state) => state.notifications.notificationCategories
export const selectPopularNotificationTags = (state) => state.notifications.popularNotificationTags
export const selectNotificationTags = (state) => state.notifications.notificationTags
export const selectNotificationComments = (state) => state.notifications.notificationComments
export const selectNotificationReplies = (state) => state.notifications.notificationReplies
export const selectNotificationEvidence = (state) => state.notifications.notificationEvidence
export const selectNotificationsLoading = (state) => state.notifications.isLoading
export const selectNotificationsCreating = (state) => state.notifications.isCreating
export const selectNotificationsUpdating = (state) => state.notifications.isUpdating
export const selectNotificationsDeleting = (state) => state.notifications.isDeleting
export const selectNotificationsError = (state) => state.notifications.error
export const selectNotificationsPagination = (state) => state.notifications.pagination
export const selectNotificationsFilters = (state) => state.notifications.filters
export const selectNotificationsByType = (type) => (state) =>
  state.notifications.notifications.filter(notification => notification.type === type)
export const selectNotificationById = (id) => (state) =>
  state.notifications.notifications.find(notification => notification._id === id) || state.notifications.currentNotification

export default notificationsSlice.reducer
