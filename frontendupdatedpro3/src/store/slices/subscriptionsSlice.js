import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { subscriptionsAPI } from '../../api/subscriptionsAPI'

// Async thunks
export const fetchSubscriptions = createAsyncThunk(
  'subscriptions/fetchSubscriptions',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptions(params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscriptions')
    }
  }
)

export const fetchSubscriptionById = createAsyncThunk(
  'subscriptions/fetchSubscriptionById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionById(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscription')
    }
  }
)

export const createSubscription = createAsyncThunk(
  'subscriptions/createSubscription',
  async (subscriptionData, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.createSubscription(subscriptionData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create subscription')
    }
  }
)

export const updateSubscription = createAsyncThunk(
  'subscriptions/updateSubscription',
  async ({ id, subscriptionData }, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.updateSubscription(id, subscriptionData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update subscription')
    }
  }
)

export const deleteSubscription = createAsyncThunk(
  'subscriptions/deleteSubscription',
  async (id, { rejectWithValue }) => {
    try {
      await subscriptionsAPI.deleteSubscription(id)
      return id
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete subscription')
    }
  }
)

export const fetchSubscriptionsByUser = createAsyncThunk(
  'subscriptions/fetchSubscriptionsByUser',
  async ({ userId, params = {} }, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionsByUser(userId, params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch user subscriptions')
    }
  }
)

export const fetchSubscriptionsByCategory = createAsyncThunk(
  'subscriptions/fetchSubscriptionsByCategory',
  async ({ category, params = {} }, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionsByCategory(category, params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscriptions by category')
    }
  }
)

export const fetchSubscriptionsByKeyword = createAsyncThunk(
  'subscriptions/fetchSubscriptionsByKeyword',
  async ({ keyword, params = {} }, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionsByKeyword(keyword, params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscriptions by keyword')
    }
  }
)

export const fetchSubscriptionStats = createAsyncThunk(
  'subscriptions/fetchSubscriptionStats',
  async (id, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionStats(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscription stats')
    }
  }
)

export const fetchSubscriptionHistory = createAsyncThunk(
  'subscriptions/fetchSubscriptionHistory',
  async (id, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionHistory(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscription history')
    }
  }
)

export const fetchSubscriptionAnalytics = createAsyncThunk(
  'subscriptions/fetchSubscriptionAnalytics',
  async (id, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionAnalytics(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscription analytics')
    }
  }
)

export const fetchSubscriptionInsights = createAsyncThunk(
  'subscriptions/fetchSubscriptionInsights',
  async (id, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionInsights(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscription insights')
    }
  }
)

export const fetchSubscriptionImpactScore = createAsyncThunk(
  'subscriptions/fetchSubscriptionImpactScore',
  async (id, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionImpactScore(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscription impact score')
    }
  }
)

export const fetchSubscriptionCredibilityScore = createAsyncThunk(
  'subscriptions/fetchSubscriptionCredibilityScore',
  async (id, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionCredibilityScore(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscription credibility score')
    }
  }
)

export const fetchSubscriptionVerificationStatus = createAsyncThunk(
  'subscriptions/fetchSubscriptionVerificationStatus',
  async (id, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionVerificationStatus(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscription verification status')
    }
  }
)

export const updateSubscriptionVerificationStatus = createAsyncThunk(
  'subscriptions/updateSubscriptionVerificationStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.updateSubscriptionVerificationStatus(id, status)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update subscription verification status')
    }
  }
)

export const fetchSubscriptionModerationHistory = createAsyncThunk(
  'subscriptions/fetchSubscriptionModerationHistory',
  async (id, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionModerationHistory(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscription moderation history')
    }
  }
)

export const fetchSubscriptionDisputeHistory = createAsyncThunk(
  'subscriptions/fetchSubscriptionDisputeHistory',
  async (id, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionDisputeHistory(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscription dispute history')
    }
  }
)

export const disputeSubscription = createAsyncThunk(
  'subscriptions/disputeSubscription',
  async ({ id, disputeData }, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.disputeSubscription(id, disputeData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to dispute subscription')
    }
  }
)

export const resolveSubscriptionDispute = createAsyncThunk(
  'subscriptions/resolveSubscriptionDispute',
  async ({ id, resolutionData }, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.resolveSubscriptionDispute(id, resolutionData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to resolve subscription dispute')
    }
  }
)

export const fetchSubscriptionCollaboration = createAsyncThunk(
  'subscriptions/fetchSubscriptionCollaboration',
  async (id, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionCollaboration(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscription collaboration')
    }
  }
)

export const inviteSubscriptionCollaborator = createAsyncThunk(
  'subscriptions/inviteSubscriptionCollaborator',
  async ({ id, collaboratorData }, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.inviteCollaborator(id, collaboratorData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to invite subscription collaborator')
    }
  }
)

export const removeSubscriptionCollaborator = createAsyncThunk(
  'subscriptions/removeSubscriptionCollaborator',
  async ({ id, collaboratorId }, { rejectWithValue }) => {
    try {
      await subscriptionsAPI.removeCollaborator(id, collaboratorId)
      return { id, collaboratorId }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to remove subscription collaborator')
    }
  }
)

export const fetchSubscriptionVersionHistory = createAsyncThunk(
  'subscriptions/fetchSubscriptionVersionHistory',
  async (id, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionVersionHistory(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscription version history')
    }
  }
)

export const restoreSubscriptionVersion = createAsyncThunk(
  'subscriptions/restoreSubscriptionVersion',
  async ({ id, versionId }, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.restoreSubscriptionVersion(id, versionId)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to restore subscription version')
    }
  }
)

export const fetchSubscriptionDiff = createAsyncThunk(
  'subscriptions/fetchSubscriptionDiff',
  async ({ id, version1, version2 }, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionDiff(id, version1, version2)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscription diff')
    }
  }
)

export const fetchSubscriptionMetadata = createAsyncThunk(
  'subscriptions/fetchSubscriptionMetadata',
  async (id, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionMetadata(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscription metadata')
    }
  }
)

export const updateSubscriptionMetadata = createAsyncThunk(
  'subscriptions/updateSubscriptionMetadata',
  async ({ id, metadata }, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.updateSubscriptionMetadata(id, metadata)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update subscription metadata')
    }
  }
)

export const fetchSubscriptionRelationships = createAsyncThunk(
  'subscriptions/fetchSubscriptionRelationships',
  async (id, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionRelationships(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscription relationships')
    }
  }
)

export const createSubscriptionRelationship = createAsyncThunk(
  'subscriptions/createSubscriptionRelationship',
  async ({ id, relationshipData }, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.createSubscriptionRelationship(id, relationshipData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create subscription relationship')
    }
  }
)

export const deleteSubscriptionRelationship = createAsyncThunk(
  'subscriptions/deleteSubscriptionRelationship',
  async ({ id, relationshipId }, { rejectWithValue }) => {
    try {
      await subscriptionsAPI.deleteSubscriptionRelationship(id, relationshipId)
      return { id, relationshipId }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete subscription relationship')
    }
  }
)

export const fetchSubscriptionRecommendations = createAsyncThunk(
  'subscriptions/fetchSubscriptionRecommendations',
  async ({ id, params = {} }, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionRecommendations(id, params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscription recommendations')
    }
  }
)

export const fetchSubscriptionFeed = createAsyncThunk(
  'subscriptions/fetchSubscriptionFeed',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionFeed(params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscription feed')
    }
  }
)

export const fetchSubscriptionTimeline = createAsyncThunk(
  'subscriptions/fetchSubscriptionTimeline',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionTimeline(params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscription timeline')
    }
  }
)

export const exportSubscription = createAsyncThunk(
  'subscriptions/exportSubscription',
  async ({ id, format = 'pdf' }, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.exportSubscription(id, format)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to export subscription')
    }
  }
)

export const fetchSubscriptionCategories = createAsyncThunk(
  'subscriptions/fetchSubscriptionCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionCategories()
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscription categories')
    }
  }
)

export const fetchPopularSubscriptionTags = createAsyncThunk(
  'subscriptions/fetchPopularSubscriptionTags',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getPopularSubscriptionTags(params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch popular subscription tags')
    }
  }
)

export const fetchSubscriptionTags = createAsyncThunk(
  'subscriptions/fetchSubscriptionTags',
  async (id, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionTags(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscription tags')
    }
  }
)

export const updateSubscriptionTags = createAsyncThunk(
  'subscriptions/updateSubscriptionTags',
  async ({ id, tags }, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.updateSubscriptionTags(id, tags)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update subscription tags')
    }
  }
)

export const fetchSubscriptionComments = createAsyncThunk(
  'subscriptions/fetchSubscriptionComments',
  async ({ id, params = {} }, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionComments(id, params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscription comments')
    }
  }
)

export const addSubscriptionComment = createAsyncThunk(
  'subscriptions/addSubscriptionComment',
  async ({ id, commentData }, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.addComment(id, commentData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add subscription comment')
    }
  }
)

export const fetchSubscriptionReplies = createAsyncThunk(
  'subscriptions/fetchSubscriptionReplies',
  async ({ id, params = {} }, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionReplies(id, params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscription replies')
    }
  }
)

export const replyToSubscription = createAsyncThunk(
  'subscriptions/replyToSubscription',
  async ({ id, replyData }, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.replyToSubscription(id, replyData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to reply to subscription')
    }
  }
)

export const fetchSubscriptionEvidence = createAsyncThunk(
  'subscriptions/fetchSubscriptionEvidence',
  async (id, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.getSubscriptionEvidence(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subscription evidence')
    }
  }
)

export const addSubscriptionEvidence = createAsyncThunk(
  'subscriptions/addSubscriptionEvidence',
  async ({ id, evidenceData }, { rejectWithValue }) => {
    try {
      const response = await subscriptionsAPI.addEvidence(id, evidenceData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add subscription evidence')
    }
  }
)

const initialState = {
  subscriptions: [],
  currentSubscription: null,
  userSubscriptions: [],
  categorySubscriptions: [],
  keywordSubscriptions: [],
  subscriptionStats: {},
  subscriptionHistories: {},
  subscriptionAnalytics: {},
  subscriptionInsights: {},
  subscriptionImpactScores: {},
  subscriptionCredibilityScores: {},
  subscriptionVerificationStatuses: {},
  subscriptionModerationHistories: {},
  subscriptionDisputeHistories: {},
  subscriptionCollaborations: {},
  subscriptionVersionHistories: {},
  subscriptionDiffs: {},
  subscriptionMetadata: {},
  subscriptionRelationships: {},
  subscriptionRecommendations: [],
  subscriptionFeed: [],
  subscriptionTimeline: [],
  subscriptionCategories: [],
  popularSubscriptionTags: [],
  subscriptionTags: {},
  subscriptionComments: {},
  subscriptionReplies: {},
  subscriptionEvidence: {},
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
    category: '',
    keyword: '',
    user: '',
    status: '',
    search: '',
    sort: 'recent',
  },
}

const subscriptionsSlice = createSlice({
  name: 'subscriptions',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    clearCurrentSubscription: (state) => {
      state.currentSubscription = null
    },
    clearUserSubscriptions: (state) => {
      state.userSubscriptions = []
    },
    clearCategorySubscriptions: (state) => {
      state.categorySubscriptions = []
    },
    clearKeywordSubscriptions: (state) => {
      state.keywordSubscriptions = []
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
      state.pagination.page = 1 // Reset to first page when filters change
    },
    clearFilters: (state) => {
      state.filters = {
        category: '',
        keyword: '',
        user: '',
        status: '',
        search: '',
        sort: 'recent',
      }
      state.pagination.page = 1
    },
    setPage: (state, action) => {
      state.pagination.page = action.payload
    },
    updateSubscriptionInList: (state, action) => {
      const index = state.subscriptions.findIndex(subscription => subscription._id === action.payload._id)
      if (index !== -1) {
        state.subscriptions[index] = action.payload
      }
    },
    removeSubscriptionFromList: (state, action) => {
      state.subscriptions = state.subscriptions.filter(subscription => subscription._id !== action.payload)
    },
    setSubscriptionVerificationStatus: (state, action) => {
      const { subscriptionId, status } = action.payload
      state.subscriptionVerificationStatuses[subscriptionId] = status
      
      // Update the subscription in the list if it exists
      const subscriptionIndex = state.subscriptions.findIndex(subscription => subscription._id === subscriptionId)
      if (subscriptionIndex !== -1) {
        state.subscriptions[subscriptionIndex].verificationStatus = status
      }
    },
  },
  extraReducers: (builder) => {
    // Fetch subscriptions
    builder
      .addCase(fetchSubscriptions.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchSubscriptions.fulfilled, (state, action) => {
        state.isLoading = false
        state.subscriptions = action.payload.data || []
        state.pagination = action.payload.pagination || state.pagination
      })
      .addCase(fetchSubscriptions.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })

    // Fetch subscription by ID
    builder
      .addCase(fetchSubscriptionById.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchSubscriptionById.fulfilled, (state, action) => {
        state.isLoading = false
        state.currentSubscription = action.payload.data || null
      })
      .addCase(fetchSubscriptionById.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })

    // Create subscription
    builder
      .addCase(createSubscription.pending, (state) => {
        state.isCreating = true
        state.error = null
      })
      .addCase(createSubscription.fulfilled, (state, action) => {
        state.isCreating = false
        state.subscriptions.unshift(action.payload.data)
        state.pagination.total += 1
      })
      .addCase(createSubscription.rejected, (state, action) => {
        state.isCreating = false
        state.error = action.payload
      })

    // Update subscription
    builder
      .addCase(updateSubscription.pending, (state) => {
        state.isUpdating = true
        state.error = null
      })
      .addCase(updateSubscription.fulfilled, (state, action) => {
        state.isUpdating = false
        const updatedSubscription = action.payload.data
        state.currentSubscription = updatedSubscription
        
        // Update in subscriptions list
        const index = state.subscriptions.findIndex(subscription => subscription._id === updatedSubscription._id)
        if (index !== -1) {
          state.subscriptions[index] = updatedSubscription
        }
      })
      .addCase(updateSubscription.rejected, (state, action) => {
        state.isUpdating = false
        state.error = action.payload
      })

    // Delete subscription
    builder
      .addCase(deleteSubscription.pending, (state) => {
        state.isDeleting = true
        state.error = null
      })
      .addCase(deleteSubscription.fulfilled, (state, action) => {
        state.isDeleting = false
        const deletedId = action.payload
        state.subscriptions = state.subscriptions.filter(subscription => subscription._id !== deletedId)
        state.pagination.total -= 1
        
        if (state.currentSubscription && state.currentSubscription._id === deletedId) {
          state.currentSubscription = null
        }
      })
      .addCase(deleteSubscription.rejected, (state, action) => {
        state.isDeleting = false
        state.error = action.payload
      })

    // Fetch subscriptions by user
    builder
      .addCase(fetchSubscriptionsByUser.fulfilled, (state, action) => {
        state.userSubscriptions = action.payload.data || []
      })

    // Fetch subscriptions by category
    builder
      .addCase(fetchSubscriptionsByCategory.fulfilled, (state, action) => {
        state.categorySubscriptions = action.payload.data || []
      })

    // Fetch subscriptions by keyword
    builder
      .addCase(fetchSubscriptionsByKeyword.fulfilled, (state, action) => {
        state.keywordSubscriptions = action.payload.data || []
      })

    // Fetch subscription stats
    builder
      .addCase(fetchSubscriptionStats.fulfilled, (state, action) => {
        const { subscriptionId, stats } = action.payload.data
        state.subscriptionStats[subscriptionId] = stats
      })

    // Fetch subscription history
    builder
      .addCase(fetchSubscriptionHistory.fulfilled, (state, action) => {
        const { subscriptionId, history } = action.payload.data
        state.subscriptionHistories[subscriptionId] = history
      })

    // Fetch subscription analytics
    builder
      .addCase(fetchSubscriptionAnalytics.fulfilled, (state, action) => {
        const { subscriptionId, analytics } = action.payload.data
        state.subscriptionAnalytics[subscriptionId] = analytics
      })

    // Fetch subscription insights
    builder
      .addCase(fetchSubscriptionInsights.fulfilled, (state, action) => {
        const { subscriptionId, insights } = action.payload.data
        state.subscriptionInsights[subscriptionId] = insights
      })

    // Fetch subscription impact score
    builder
      .addCase(fetchSubscriptionImpactScore.fulfilled, (state, action) => {
        const { subscriptionId, score } = action.payload.data
        state.subscriptionImpactScores[subscriptionId] = score
      })

    // Fetch subscription credibility score
    builder
      .addCase(fetchSubscriptionCredibilityScore.fulfilled, (state, action) => {
        const { subscriptionId, score } = action.payload.data
        state.subscriptionCredibilityScores[subscriptionId] = score
      })

    // Fetch subscription verification status
    builder
      .addCase(fetchSubscriptionVerificationStatus.fulfilled, (state, action) => {
        const { subscriptionId, status } = action.payload.data
        state.subscriptionVerificationStatuses[subscriptionId] = status
      })

    // Update subscription verification status
    builder
      .addCase(updateSubscriptionVerificationStatus.fulfilled, (state, action) => {
        const { subscriptionId, status } = action.payload.data
        state.subscriptionVerificationStatuses[subscriptionId] = status
      })

    // Fetch subscription moderation history
    builder
      .addCase(fetchSubscriptionModerationHistory.fulfilled, (state, action) => {
        const { subscriptionId, history } = action.payload.data
        state.subscriptionModerationHistories[subscriptionId] = history
      })

    // Fetch subscription dispute history
    builder
      .addCase(fetchSubscriptionDisputeHistory.fulfilled, (state, action) => {
        const { subscriptionId, history } = action.payload.data
        state.subscriptionDisputeHistories[subscriptionId] = history
      })

    // Dispute subscription
    builder
      .addCase(disputeSubscription.fulfilled, (state, action) => {
        const updatedSubscription = action.payload.data
        state.currentSubscription = updatedSubscription
        
        // Update in subscriptions list
        const index = state.subscriptions.findIndex(subscription => subscription._id === updatedSubscription._id)
        if (index !== -1) {
          state.subscriptions[index] = updatedSubscription
        }
      })

    // Resolve subscription dispute
    builder
      .addCase(resolveSubscriptionDispute.fulfilled, (state, action) => {
        const updatedSubscription = action.payload.data
        state.currentSubscription = updatedSubscription
        
        // Update in subscriptions list
        const index = state.subscriptions.findIndex(subscription => subscription._id === updatedSubscription._id)
        if (index !== -1) {
          state.subscriptions[index] = updatedSubscription
        }
      })

    // Fetch subscription collaboration
    builder
      .addCase(fetchSubscriptionCollaboration.fulfilled, (state, action) => {
        const { subscriptionId, collaboration } = action.payload.data
        state.subscriptionCollaborations[subscriptionId] = collaboration
      })

    // Invite subscription collaborator
    builder
      .addCase(inviteSubscriptionCollaborator.fulfilled, (state, action) => {
        const { subscriptionId, collaboration } = action.payload.data
        state.subscriptionCollaborations[subscriptionId] = collaboration
      })

    // Remove subscription collaborator
    builder
      .addCase(removeSubscriptionCollaborator.fulfilled, (state, action) => {
        const { subscriptionId, collaboration } = action.payload.data
        state.subscriptionCollaborations[subscriptionId] = collaboration
      })

    // Fetch subscription version history
    builder
      .addCase(fetchSubscriptionVersionHistory.fulfilled, (state, action) => {
        const { subscriptionId, history } = action.payload.data
        state.subscriptionVersionHistories[subscriptionId] = history
      })

    // Restore subscription version
    builder
      .addCase(restoreSubscriptionVersion.fulfilled, (state, action) => {
        const updatedSubscription = action.payload.data
        state.currentSubscription = updatedSubscription
        
        // Update in subscriptions list
        const index = state.subscriptions.findIndex(subscription => subscription._id === updatedSubscription._id)
        if (index !== -1) {
          state.subscriptions[index] = updatedSubscription
        }
      })

    // Fetch subscription diff
    builder
      .addCase(fetchSubscriptionDiff.fulfilled, (state, action) => {
        const { subscriptionId, diff } = action.payload.data
        state.subscriptionDiffs[subscriptionId] = diff
      })

    // Fetch subscription metadata
    builder
      .addCase(fetchSubscriptionMetadata.fulfilled, (state, action) => {
        const { subscriptionId, metadata } = action.payload.data
        state.subscriptionMetadata[subscriptionId] = metadata
      })

    // Update subscription metadata
    builder
      .addCase(updateSubscriptionMetadata.fulfilled, (state, action) => {
        const { subscriptionId, metadata } = action.payload.data
        state.subscriptionMetadata[subscriptionId] = metadata
      })

    // Fetch subscription relationships
    builder
      .addCase(fetchSubscriptionRelationships.fulfilled, (state, action) => {
        const { subscriptionId, relationships } = action.payload.data
        state.subscriptionRelationships[subscriptionId] = relationships
      })

    // Create subscription relationship
    builder
      .addCase(createSubscriptionRelationship.fulfilled, (state, action) => {
        const { subscriptionId, relationships } = action.payload.data
        state.subscriptionRelationships[subscriptionId] = relationships
      })

    // Delete subscription relationship
    builder
      .addCase(deleteSubscriptionRelationship.fulfilled, (state, action) => {
        const { subscriptionId, relationships } = action.payload.data
        state.subscriptionRelationships[subscriptionId] = relationships
      })

    // Fetch subscription recommendations
    builder
      .addCase(fetchSubscriptionRecommendations.fulfilled, (state, action) => {
        state.subscriptionRecommendations = action.payload.data || []
      })

    // Fetch subscription feed
    builder
      .addCase(fetchSubscriptionFeed.fulfilled, (state, action) => {
        state.subscriptionFeed = action.payload.data || []
      })

    // Fetch subscription timeline
    builder
      .addCase(fetchSubscriptionTimeline.fulfilled, (state, action) => {
        state.subscriptionTimeline = action.payload.data || []
      })

    // Fetch subscription categories
    builder
      .addCase(fetchSubscriptionCategories.fulfilled, (state, action) => {
        state.subscriptionCategories = action.payload.data || []
      })

    // Fetch popular subscription tags
    builder
      .addCase(fetchPopularSubscriptionTags.fulfilled, (state, action) => {
        state.popularSubscriptionTags = action.payload.data || []
      })

    // Fetch subscription tags
    builder
      .addCase(fetchSubscriptionTags.fulfilled, (state, action) => {
        const { subscriptionId, tags } = action.payload.data
        state.subscriptionTags[subscriptionId] = tags
      })

    // Update subscription tags
    builder
      .addCase(updateSubscriptionTags.fulfilled, (state, action) => {
        const { subscriptionId, tags } = action.payload.data
        state.subscriptionTags[subscriptionId] = tags
      })

    // Fetch subscription comments
    builder
      .addCase(fetchSubscriptionComments.fulfilled, (state, action) => {
        const { subscriptionId, comments } = action.payload.data
        state.subscriptionComments[subscriptionId] = comments
      })

    // Add subscription comment
    builder
      .addCase(addSubscriptionComment.fulfilled, (state, action) => {
        const { subscriptionId, comments } = action.payload.data
        state.subscriptionComments[subscriptionId] = comments
      })

    // Fetch subscription replies
    builder
      .addCase(fetchSubscriptionReplies.fulfilled, (state, action) => {
        const { subscriptionId, replies } = action.payload.data
        state.subscriptionReplies[subscriptionId] = replies
      })

    // Reply to subscription
    builder
      .addCase(replyToSubscription.fulfilled, (state, action) => {
        const { subscriptionId, replies } = action.payload.data
        state.subscriptionReplies[subscriptionId] = replies
      })

    // Fetch subscription evidence
    builder
      .addCase(fetchSubscriptionEvidence.fulfilled, (state, action) => {
        const { subscriptionId, evidence } = action.payload.data
        state.subscriptionEvidence[subscriptionId] = evidence
      })

    // Add subscription evidence
    builder
      .addCase(addSubscriptionEvidence.fulfilled, (state, action) => {
        const { subscriptionId, evidence } = action.payload.data
        state.subscriptionEvidence[subscriptionId] = evidence
      })
  },
})

export const {
  clearError,
  clearCurrentSubscription,
  clearUserSubscriptions,
  clearCategorySubscriptions,
  clearKeywordSubscriptions,
  setFilters,
  clearFilters,
  setPage,
  updateSubscriptionInList,
  removeSubscriptionFromList,
  setSubscriptionVerificationStatus,
} = subscriptionsSlice.actions

// Selectors
export const selectSubscriptions = (state) => state.subscriptions.subscriptions
export const selectCurrentSubscription = (state) => state.subscriptions.currentSubscription
export const selectUserSubscriptions = (state) => state.subscriptions.userSubscriptions
export const selectCategorySubscriptions = (state) => state.subscriptions.categorySubscriptions
export const selectKeywordSubscriptions = (state) => state.subscriptions.keywordSubscriptions
export const selectSubscriptionStats = (state) => state.subscriptions.subscriptionStats
export const selectSubscriptionHistories = (state) => state.subscriptions.subscriptionHistories
export const selectSubscriptionAnalytics = (state) => state.subscriptions.subscriptionAnalytics
export const selectSubscriptionInsights = (state) => state.subscriptions.subscriptionInsights
export const selectSubscriptionImpactScores = (state) => state.subscriptions.subscriptionImpactScores
export const selectSubscriptionCredibilityScores = (state) => state.subscriptions.subscriptionCredibilityScores
export const selectSubscriptionVerificationStatuses = (state) => state.subscriptions.subscriptionVerificationStatuses
export const selectSubscriptionModerationHistories = (state) => state.subscriptions.subscriptionModerationHistories
export const selectSubscriptionDisputeHistories = (state) => state.subscriptions.subscriptionDisputeHistories
export const selectSubscriptionCollaborations = (state) => state.subscriptions.subscriptionCollaborations
export const selectSubscriptionVersionHistories = (state) => state.subscriptions.subscriptionVersionHistories
export const selectSubscriptionDiffs = (state) => state.subscriptions.subscriptionDiffs
export const selectSubscriptionMetadata = (state) => state.subscriptions.subscriptionMetadata
export const selectSubscriptionRelationships = (state) => state.subscriptions.subscriptionRelationships
export const selectSubscriptionRecommendations = (state) => state.subscriptions.subscriptionRecommendations
export const selectSubscriptionFeed = (state) => state.subscriptions.subscriptionFeed
export const selectSubscriptionTimeline = (state) => state.subscriptions.subscriptionTimeline
export const selectSubscriptionCategories = (state) => state.subscriptions.subscriptionCategories
export const selectPopularSubscriptionTags = (state) => state.subscriptions.popularSubscriptionTags
export const selectSubscriptionTags = (state) => state.subscriptions.subscriptionTags
export const selectSubscriptionComments = (state) => state.subscriptions.subscriptionComments
export const selectSubscriptionReplies = (state) => state.subscriptions.subscriptionReplies
export const selectSubscriptionEvidence = (state) => state.subscriptions.subscriptionEvidence
export const selectSubscriptionsLoading = (state) => state.subscriptions.isLoading
export const selectSubscriptionsCreating = (state) => state.subscriptions.isCreating
export const selectSubscriptionsUpdating = (state) => state.subscriptions.isUpdating
export const selectSubscriptionsDeleting = (state) => state.subscriptions.isDeleting
export const selectSubscriptionsError = (state) => state.subscriptions.error
export const selectSubscriptionsPagination = (state) => state.subscriptions.pagination
export const selectSubscriptionsFilters = (state) => state.subscriptions.filters
export const selectSubscriptionsByCategory = (category) => (state) =>
  state.subscriptions.subscriptions.filter(subscription => subscription.category === category)
export const selectSubscriptionById = (id) => (state) =>
  state.subscriptions.subscriptions.find(subscription => subscription._id === id) || state.subscriptions.currentSubscription

export default subscriptionsSlice.reducer
