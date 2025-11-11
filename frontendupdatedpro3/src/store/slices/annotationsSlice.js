import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { annotationsAPI } from '../../api/annotationsAPI'
// Async thunks
export const fetchAnnotations = createAsyncThunk(
  'annotations/fetchAnnotations',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getAnnotations(params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch annotations')
    }
  }
)

export const fetchAnnotationById = createAsyncThunk(
  'annotations/fetchAnnotationById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getAnnotationById(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch annotation')
    }
  }
)

export const createAnnotation = createAsyncThunk(
  'annotations/createAnnotation',
  async (annotationData, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.createAnnotation(annotationData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create annotation')
    }
  }
)

export const updateAnnotation = createAsyncThunk(
  'annotations/updateAnnotation',
  async ({ id, annotationData }, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.updateAnnotation(id, annotationData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update annotation')
    }
  }
)

export const deleteAnnotation = createAsyncThunk(
  'annotations/deleteAnnotation',
  async (id, { rejectWithValue }) => {
    try {
      await annotationsAPI.deleteAnnotation(id)
      return id
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete annotation')
    }
  }
)

export const voteOnAnnotation = createAsyncThunk(
  'annotations/voteOnAnnotation',
  async ({ id, voteData }, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.voteOnAnnotation(id, voteData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to vote on annotation')
    }
  }
)

export const flagAnnotation = createAsyncThunk(
  'annotations/flagAnnotation',
  async ({ id, reason }, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.flagAnnotation(id, reason)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to flag annotation')
    }
  }
)

export const fetchAnnotationsByArticle = createAsyncThunk(
  'annotations/fetchAnnotationsByArticle',
  async ({ articleId, params = {} }, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getAnnotationsByArticle(articleId, params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch article annotations')
    }
  }
)

export const fetchAnnotationsByUser = createAsyncThunk(
  'annotations/fetchAnnotationsByUser',
  async ({ userId, params = {} }, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getAnnotationsByUser(userId, params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch user annotations')
    }
  }
)

export const fetchAnnotationStats = createAsyncThunk(
  'annotations/fetchAnnotationStats',
  async (id, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getAnnotationStats(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch annotation stats')
    }
  }
)

export const fetchAnnotationHistory = createAsyncThunk(
  'annotations/fetchAnnotationHistory',
  async (id, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getAnnotationHistory(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch annotation history')
    }
  }
)

export const fetchAnnotationEvidence = createAsyncThunk(
  'annotations/fetchAnnotationEvidence',
  async (id, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getAnnotationEvidence(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch annotation evidence')
    }
  }
)

export const addAnnotationEvidence = createAsyncThunk(
  'annotations/addAnnotationEvidence',
  async ({ id, evidenceData }, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.addEvidence(id, evidenceData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add annotation evidence')
    }
  }
)

export const fetchAnnotationReplies = createAsyncThunk(
  'annotations/fetchAnnotationReplies',
  async ({ id, params = {} }, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getAnnotationReplies(id, params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch annotation replies')
    }
  }
)

export const replyToAnnotation = createAsyncThunk(
  'annotations/replyToAnnotation',
  async ({ id, replyData }, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.replyToAnnotation(id, replyData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to reply to annotation')
    }
  }
)

export const fetchAnnotationTags = createAsyncThunk(
  'annotations/fetchAnnotationTags',
  async (id, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getAnnotationTags(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch annotation tags')
    }
  }
)

export const updateAnnotationTags = createAsyncThunk(
  'annotations/updateAnnotationTags',
  async ({ id, tags }, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.updateAnnotationTags(id, tags)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update annotation tags')
    }
  }
)

export const fetchAnnotationCategories = createAsyncThunk(
  'annotations/fetchAnnotationCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getAnnotationCategories()
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch annotation categories')
    }
  }
)

export const fetchPopularAnnotationTags = createAsyncThunk(
  'annotations/fetchPopularAnnotationTags',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getPopularAnnotationTags(params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch popular annotation tags')
    }
  }
)

export const fetchAnnotationRecommendations = createAsyncThunk(
  'annotations/fetchAnnotationRecommendations',
  async ({ id, params = {} }, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getAnnotationRecommendations(id, params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch annotation recommendations')
    }
  }
)

export const fetchAnnotationFeed = createAsyncThunk(
  'annotations/fetchAnnotationFeed',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getAnnotationFeed(params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch annotation feed')
    }
  }
)

export const fetchAnnotationTimeline = createAsyncThunk(
  'annotations/fetchAnnotationTimeline',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getAnnotationTimeline(params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch annotation timeline')
    }
  }
)

export const exportAnnotation = createAsyncThunk(
  'annotations/exportAnnotation',
  async ({ id, format = 'pdf' }, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.exportAnnotation(id, format)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to export annotation')
    }
  }
)

export const fetchAnnotationAnalytics = createAsyncThunk(
  'annotations/fetchAnnotationAnalytics',
  async (id, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getAnnotationAnalytics(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch annotation analytics')
    }
  }
)

export const fetchAnnotationInsights = createAsyncThunk(
  'annotations/fetchAnnotationInsights',
  async (id, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getAnnotationInsights(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch annotation insights')
    }
  }
)

export const fetchAnnotationImpactScore = createAsyncThunk(
  'annotations/fetchAnnotationImpactScore',
  async (id, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getAnnotationImpactScore(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch annotation impact score')
    }
  }
)

export const fetchAnnotationCredibilityScore = createAsyncThunk(
  'annotations/fetchAnnotationCredibilityScore',
  async (id, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getAnnotationCredibilityScore(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch annotation credibility score')
    }
  }
)

export const fetchAnnotationVerificationStatus = createAsyncThunk(
  'annotations/fetchAnnotationVerificationStatus',
  async (id, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getAnnotationVerificationStatus(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch annotation verification status')
    }
  }
)

export const updateAnnotationVerificationStatus = createAsyncThunk(
  'annotations/updateAnnotationVerificationStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.updateAnnotationVerificationStatus(id, status)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update annotation verification status')
    }
  }
)

export const fetchAnnotationModerationHistory = createAsyncThunk(
  'annotations/fetchAnnotationModerationHistory',
  async (id, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getAnnotationModerationHistory(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch annotation moderation history')
    }
  }
)

export const fetchAnnotationDisputeHistory = createAsyncThunk(
  'annotations/fetchAnnotationDisputeHistory',
  async (id, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getAnnotationDisputeHistory(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch annotation dispute history')
    }
  }
)

export const disputeAnnotation = createAsyncThunk(
  'annotations/disputeAnnotation',
  async ({ id, disputeData }, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.disputeAnnotation(id, disputeData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to dispute annotation')
    }
  }
)

export const resolveAnnotationDispute = createAsyncThunk(
  'annotations/resolveAnnotationDispute',
  async ({ id, resolutionData }, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.resolveAnnotationDispute(id, resolutionData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to resolve annotation dispute')
    }
  }
)

export const fetchAnnotationCollaboration = createAsyncThunk(
  'annotations/fetchAnnotationCollaboration',
  async (id, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getAnnotationCollaboration(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch annotation collaboration')
    }
  }
)

export const inviteAnnotationCollaborator = createAsyncThunk(
  'annotations/inviteAnnotationCollaborator',
  async ({ id, collaboratorData }, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.inviteCollaborator(id, collaboratorData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to invite annotation collaborator')
    }
  }
)

export const removeAnnotationCollaborator = createAsyncThunk(
  'annotations/removeAnnotationCollaborator',
  async ({ id, collaboratorId }, { rejectWithValue }) => {
    try {
      await annotationsAPI.removeCollaborator(id, collaboratorId)
      return { id, collaboratorId }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to remove annotation collaborator')
    }
  }
)

export const fetchAnnotationVersionHistory = createAsyncThunk(
  'annotations/fetchAnnotationVersionHistory',
  async (id, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getAnnotationVersionHistory(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch annotation version history')
    }
  }
)

export const restoreAnnotationVersion = createAsyncThunk(
  'annotations/restoreAnnotationVersion',
  async ({ id, versionId }, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.restoreAnnotationVersion(id, versionId)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to restore annotation version')
    }
  }
)

export const fetchAnnotationDiff = createAsyncThunk(
  'annotations/fetchAnnotationDiff',
  async ({ id, version1, version2 }, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getAnnotationDiff(id, version1, version2)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch annotation diff')
    }
  }
)

export const fetchAnnotationMetadata = createAsyncThunk(
  'annotations/fetchAnnotationMetadata',
  async (id, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getAnnotationMetadata(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch annotation metadata')
    }
  }
)

export const updateAnnotationMetadata = createAsyncThunk(
  'annotations/updateAnnotationMetadata',
  async ({ id, metadata }, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.updateAnnotationMetadata(id, metadata)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update annotation metadata')
    }
  }
)

export const fetchAnnotationRelationships = createAsyncThunk(
  'annotations/fetchAnnotationRelationships',
  async (id, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.getAnnotationRelationships(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch annotation relationships')
    }
  }
)

export const createAnnotationRelationship = createAsyncThunk(
  'annotations/createAnnotationRelationship',
  async ({ id, relationshipData }, { rejectWithValue }) => {
    try {
      const response = await annotationsAPI.createAnnotationRelationship(id, relationshipData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create annotation relationship')
    }
  }
)

export const deleteAnnotationRelationship = createAsyncThunk(
  'annotations/deleteAnnotationRelationship',
  async ({ id, relationshipId }, { rejectWithValue }) => {
    try {
      await annotationsAPI.deleteAnnotationRelationship(id, relationshipId)
      return { id, relationshipId }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete annotation relationship')
    }
  }
)

const initialState = {
  annotations: [],
  currentAnnotation: null,
  articleAnnotations: [],
  userAnnotations: [],
  annotationStats: {},
  annotationHistories: {},
  annotationEvidence: {},
  annotationReplies: {},
  annotationTags: {},
  annotationCategories: [],
  popularAnnotationTags: [],
  annotationRecommendations: [],
  annotationFeed: [],
  annotationTimeline: [],
  annotationAnalytics: {},
  annotationInsights: {},
  annotationImpactScores: {},
  annotationCredibilityScores: {},
  annotationVerificationStatuses: {},
  annotationModerationHistories: {},
  annotationDisputeHistories: {},
  annotationCollaborations: {},
  annotationVersionHistories: {},
  annotationDiffs: {},
  annotationMetadata: {},
  annotationRelationships: {},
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
    article: '',
    user: '',
    category: '',
    status: '',
    search: '',
    sort: 'recent',
  },
}

const annotationsSlice = createSlice({
  name: 'annotations',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    clearCurrentAnnotation: (state) => {
      state.currentAnnotation = null
    },
    clearArticleAnnotations: (state) => {
      state.articleAnnotations = []
    },
    clearUserAnnotations: (state) => {
      state.userAnnotations = []
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
      state.pagination.page = 1 // Reset to first page when filters change
    },
    clearFilters: (state) => {
      state.filters = {
        article: '',
        user: '',
        category: '',
        status: '',
        search: '',
        sort: 'recent',
      }
      state.pagination.page = 1
    },
    setPage: (state, action) => {
      state.pagination.page = action.payload
    },
    updateAnnotationInList: (state, action) => {
      const index = state.annotations.findIndex(annotation => annotation._id === action.payload._id)
      if (index !== -1) {
        state.annotations[index] = action.payload
      }
    },
    removeAnnotationFromList: (state, action) => {
      state.annotations = state.annotations.filter(annotation => annotation._id !== action.payload)
    },
    setAnnotationVerificationStatus: (state, action) => {
      const { annotationId, status } = action.payload
      state.annotationVerificationStatuses[annotationId] = status
      
      // Update the annotation in the list if it exists
      const annotationIndex = state.annotations.findIndex(annotation => annotation._id === annotationId)
      if (annotationIndex !== -1) {
        state.annotations[annotationIndex].verificationStatus = status
      }
    },
  },
  extraReducers: (builder) => {
    // Fetch annotations
    builder
      .addCase(fetchAnnotations.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchAnnotations.fulfilled, (state, action) => {
        state.isLoading = false
        state.annotations = action.payload.data || []
        state.pagination = action.payload.pagination || state.pagination
      })
      .addCase(fetchAnnotations.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })

    // Fetch annotation by ID
    builder
      .addCase(fetchAnnotationById.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchAnnotationById.fulfilled, (state, action) => {
        state.isLoading = false
        state.currentAnnotation = action.payload.data || null
      })
      .addCase(fetchAnnotationById.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })

    // Create annotation
    builder
      .addCase(createAnnotation.pending, (state) => {
        state.isCreating = true
        state.error = null
      })
      .addCase(createAnnotation.fulfilled, (state, action) => {
        state.isCreating = false
        state.annotations.unshift(action.payload.data)
        state.pagination.total += 1
      })
      .addCase(createAnnotation.rejected, (state, action) => {
        state.isCreating = false
        state.error = action.payload
      })

    // Update annotation
    builder
      .addCase(updateAnnotation.pending, (state) => {
        state.isUpdating = true
        state.error = null
      })
      .addCase(updateAnnotation.fulfilled, (state, action) => {
        state.isUpdating = false
        const updatedAnnotation = action.payload.data
        state.currentAnnotation = updatedAnnotation
        
        // Update in annotations list
        const index = state.annotations.findIndex(annotation => annotation._id === updatedAnnotation._id)
        if (index !== -1) {
          state.annotations[index] = updatedAnnotation
        }
      })
      .addCase(updateAnnotation.rejected, (state, action) => {
        state.isUpdating = false
        state.error = action.payload
      })

    // Delete annotation
    builder
      .addCase(deleteAnnotation.pending, (state) => {
        state.isDeleting = true
        state.error = null
      })
      .addCase(deleteAnnotation.fulfilled, (state, action) => {
        state.isDeleting = false
        const deletedId = action.payload
        state.annotations = state.annotations.filter(annotation => annotation._id !== deletedId)
        state.pagination.total -= 1
        
        if (state.currentAnnotation && state.currentAnnotation._id === deletedId) {
          state.currentAnnotation = null
        }
      })
      .addCase(deleteAnnotation.rejected, (state, action) => {
        state.isDeleting = false
        state.error = action.payload
      })

    // Vote on annotation
    builder
      .addCase(voteOnAnnotation.fulfilled, (state, action) => {
        const updatedAnnotation = action.payload.data
        state.currentAnnotation = updatedAnnotation
        
        // Update in annotations list
        const index = state.annotations.findIndex(annotation => annotation._id === updatedAnnotation._id)
        if (index !== -1) {
          state.annotations[index] = updatedAnnotation
        }
      })

    // Flag annotation
    builder
      .addCase(flagAnnotation.fulfilled, (state, action) => {
        const updatedAnnotation = action.payload.data
        state.currentAnnotation = updatedAnnotation
        
        // Update in annotations list
        const index = state.annotations.findIndex(annotation => annotation._id === updatedAnnotation._id)
        if (index !== -1) {
          state.annotations[index] = updatedAnnotation
        }
      })

    // Fetch annotations by article
    builder
      .addCase(fetchAnnotationsByArticle.fulfilled, (state, action) => {
        state.articleAnnotations = action.payload.data || []
      })

    // Fetch annotations by user
    builder
      .addCase(fetchAnnotationsByUser.fulfilled, (state, action) => {
        state.userAnnotations = action.payload.data || []
      })

    // Fetch annotation stats
    builder
      .addCase(fetchAnnotationStats.fulfilled, (state, action) => {
        const { annotationId, stats } = action.payload.data
        state.annotationStats[annotationId] = stats
      })

    // Fetch annotation history
    builder
      .addCase(fetchAnnotationHistory.fulfilled, (state, action) => {
        const { annotationId, history } = action.payload.data
        state.annotationHistories[annotationId] = history
      })

    // Fetch annotation evidence
    builder
      .addCase(fetchAnnotationEvidence.fulfilled, (state, action) => {
        const { annotationId, evidence } = action.payload.data
        state.annotationEvidence[annotationId] = evidence
      })

    // Add annotation evidence
    builder
      .addCase(addAnnotationEvidence.fulfilled, (state, action) => {
        const { annotationId, evidence } = action.payload.data
        state.annotationEvidence[annotationId] = evidence
      })

    // Fetch annotation replies
    builder
      .addCase(fetchAnnotationReplies.fulfilled, (state, action) => {
        const { annotationId, replies } = action.payload.data
        state.annotationReplies[annotationId] = replies
      })

    // Reply to annotation
    builder
      .addCase(replyToAnnotation.fulfilled, (state, action) => {
        const { annotationId, replies } = action.payload.data
        state.annotationReplies[annotationId] = replies
      })

    // Fetch annotation tags
    builder
      .addCase(fetchAnnotationTags.fulfilled, (state, action) => {
        const { annotationId, tags } = action.payload.data
        state.annotationTags[annotationId] = tags
      })

    // Update annotation tags
    builder
      .addCase(updateAnnotationTags.fulfilled, (state, action) => {
        const { annotationId, tags } = action.payload.data
        state.annotationTags[annotationId] = tags
      })

    // Fetch annotation categories
    builder
      .addCase(fetchAnnotationCategories.fulfilled, (state, action) => {
        state.annotationCategories = action.payload.data || []
      })

    // Fetch popular annotation tags
    builder
      .addCase(fetchPopularAnnotationTags.fulfilled, (state, action) => {
        state.popularAnnotationTags = action.payload.data || []
      })

    // Fetch annotation recommendations
    builder
      .addCase(fetchAnnotationRecommendations.fulfilled, (state, action) => {
        state.annotationRecommendations = action.payload.data || []
      })

    // Fetch annotation feed
    builder
      .addCase(fetchAnnotationFeed.fulfilled, (state, action) => {
        state.annotationFeed = action.payload.data || []
      })

    // Fetch annotation timeline
    builder
      .addCase(fetchAnnotationTimeline.fulfilled, (state, action) => {
        state.annotationTimeline = action.payload.data || []
      })

    // Fetch annotation analytics
    builder
      .addCase(fetchAnnotationAnalytics.fulfilled, (state, action) => {
        const { annotationId, analytics } = action.payload.data
        state.annotationAnalytics[annotationId] = analytics
      })

    // Fetch annotation insights
    builder
      .addCase(fetchAnnotationInsights.fulfilled, (state, action) => {
        const { annotationId, insights } = action.payload.data
        state.annotationInsights[annotationId] = insights
      })

    // Fetch annotation impact score
    builder
      .addCase(fetchAnnotationImpactScore.fulfilled, (state, action) => {
        const { annotationId, score } = action.payload.data
        state.annotationImpactScores[annotationId] = score
      })

    // Fetch annotation credibility score
    builder
      .addCase(fetchAnnotationCredibilityScore.fulfilled, (state, action) => {
        const { annotationId, score } = action.payload.data
        state.annotationCredibilityScores[annotationId] = score
      })

    // Fetch annotation verification status
    builder
      .addCase(fetchAnnotationVerificationStatus.fulfilled, (state, action) => {
        const { annotationId, status } = action.payload.data
        state.annotationVerificationStatuses[annotationId] = status
      })

    // Update annotation verification status
    builder
      .addCase(updateAnnotationVerificationStatus.fulfilled, (state, action) => {
        const { annotationId, status } = action.payload.data
        state.annotationVerificationStatuses[annotationId] = status
      })

    // Fetch annotation moderation history
    builder
      .addCase(fetchAnnotationModerationHistory.fulfilled, (state, action) => {
        const { annotationId, history } = action.payload.data
        state.annotationModerationHistories[annotationId] = history
      })

    // Fetch annotation dispute history
    builder
      .addCase(fetchAnnotationDisputeHistory.fulfilled, (state, action) => {
        const { annotationId, history } = action.payload.data
        state.annotationDisputeHistories[annotationId] = history
      })

    // Dispute annotation
    builder
      .addCase(disputeAnnotation.fulfilled, (state, action) => {
        const updatedAnnotation = action.payload.data
        state.currentAnnotation = updatedAnnotation
        
        // Update in annotations list
        const index = state.annotations.findIndex(annotation => annotation._id === updatedAnnotation._id)
        if (index !== -1) {
          state.annotations[index] = updatedAnnotation
        }
      })

    // Resolve annotation dispute
    builder
      .addCase(resolveAnnotationDispute.fulfilled, (state, action) => {
        const updatedAnnotation = action.payload.data
        state.currentAnnotation = updatedAnnotation
        
        // Update in annotations list
        const index = state.annotations.findIndex(annotation => annotation._id === updatedAnnotation._id)
        if (index !== -1) {
          state.annotations[index] = updatedAnnotation
        }
      })

    // Fetch annotation collaboration
    builder
      .addCase(fetchAnnotationCollaboration.fulfilled, (state, action) => {
        const { annotationId, collaboration } = action.payload.data
        state.annotationCollaborations[annotationId] = collaboration
      })

    // Invite annotation collaborator
    builder
      .addCase(inviteAnnotationCollaborator.fulfilled, (state, action) => {
        const { annotationId, collaboration } = action.payload.data
        state.annotationCollaborations[annotationId] = collaboration
      })

    // Remove annotation collaborator
    builder
      .addCase(removeAnnotationCollaborator.fulfilled, (state, action) => {
        const { annotationId, collaboration } = action.payload.data
        state.annotationCollaborations[annotationId] = collaboration
      })

    // Fetch annotation version history
    builder
      .addCase(fetchAnnotationVersionHistory.fulfilled, (state, action) => {
        const { annotationId, history } = action.payload.data
        state.annotationVersionHistories[annotationId] = history
      })

    // Restore annotation version
    builder
      .addCase(restoreAnnotationVersion.fulfilled, (state, action) => {
        const updatedAnnotation = action.payload.data
        state.currentAnnotation = updatedAnnotation
        
        // Update in annotations list
        const index = state.annotations.findIndex(annotation => annotation._id === updatedAnnotation._id)
        if (index !== -1) {
          state.annotations[index] = updatedAnnotation
        }
      })

    // Fetch annotation diff
    builder
      .addCase(fetchAnnotationDiff.fulfilled, (state, action) => {
        const { annotationId, diff } = action.payload.data
        state.annotationDiffs[annotationId] = diff
      })

    // Fetch annotation metadata
    builder
      .addCase(fetchAnnotationMetadata.fulfilled, (state, action) => {
        const { annotationId, metadata } = action.payload.data
        state.annotationMetadata[annotationId] = metadata
      })

    // Update annotation metadata
    builder
      .addCase(updateAnnotationMetadata.fulfilled, (state, action) => {
        const { annotationId, metadata } = action.payload.data
        state.annotationMetadata[annotationId] = metadata
      })

    // Fetch annotation relationships
    builder
      .addCase(fetchAnnotationRelationships.fulfilled, (state, action) => {
        const { annotationId, relationships } = action.payload.data
        state.annotationRelationships[annotationId] = relationships
      })

    // Create annotation relationship
    builder
      .addCase(createAnnotationRelationship.fulfilled, (state, action) => {
        const { annotationId, relationships } = action.payload.data
        state.annotationRelationships[annotationId] = relationships
      })

    // Delete annotation relationship
    builder
      .addCase(deleteAnnotationRelationship.fulfilled, (state, action) => {
        const { annotationId, relationships } = action.payload.data
        state.annotationRelationships[annotationId] = relationships
      })
  },
})

export const {
  clearError,
  clearCurrentAnnotation,
  clearArticleAnnotations,
  clearUserAnnotations,
  setFilters,
  clearFilters,
  setPage,
  updateAnnotationInList,
  removeAnnotationFromList,
  setAnnotationVerificationStatus,
} = annotationsSlice.actions

// Selectors
export const selectAnnotations = (state) => state.annotations.annotations
export const selectCurrentAnnotation = (state) => state.annotations.currentAnnotation
export const selectArticleAnnotations = (state) => state.annotations.articleAnnotations
export const selectUserAnnotations = (state) => state.annotations.userAnnotations
export const selectAnnotationStats = (state) => state.annotations.annotationStats
export const selectAnnotationHistories = (state) => state.annotations.annotationHistories
export const selectAnnotationEvidence = (state) => state.annotations.annotationEvidence
export const selectAnnotationReplies = (state) => state.annotations.annotationReplies
export const selectAnnotationTags = (state) => state.annotations.annotationTags
export const selectAnnotationCategories = (state) => state.annotations.annotationCategories
export const selectPopularAnnotationTags = (state) => state.annotations.popularAnnotationTags
export const selectAnnotationRecommendations = (state) => state.annotations.annotationRecommendations
export const selectAnnotationFeed = (state) => state.annotations.annotationFeed
export const selectAnnotationTimeline = (state) => state.annotations.annotationTimeline
export const selectAnnotationAnalytics = (state) => state.annotations.annotationAnalytics
export const selectAnnotationInsights = (state) => state.annotations.annotationInsights
export const selectAnnotationImpactScores = (state) => state.annotations.annotationImpactScores
export const selectAnnotationCredibilityScores = (state) => state.annotations.annotationCredibilityScores
export const selectAnnotationVerificationStatuses = (state) => state.annotations.annotationVerificationStatuses
export const selectAnnotationModerationHistories = (state) => state.annotations.annotationModerationHistories
export const selectAnnotationDisputeHistories = (state) => state.annotations.annotationDisputeHistories
export const selectAnnotationCollaborations = (state) => state.annotations.annotationCollaborations
export const selectAnnotationVersionHistories = (state) => state.annotations.annotationVersionHistories
export const selectAnnotationDiffs = (state) => state.annotations.annotationDiffs
export const selectAnnotationMetadata = (state) => state.annotations.annotationMetadata
export const selectAnnotationRelationships = (state) => state.annotations.annotationRelationships
export const selectAnnotationsLoading = (state) => state.annotations.isLoading
export const selectAnnotationsCreating = (state) => state.annotations.isCreating
export const selectAnnotationsUpdating = (state) => state.annotations.isUpdating
export const selectAnnotationsDeleting = (state) => state.annotations.isDeleting
export const selectAnnotationsError = (state) => state.annotations.error
export const selectAnnotationsPagination = (state) => state.annotations.pagination
export const selectAnnotationsFilters = (state) => state.annotations.filters
export const selectAnnotationsByArticle = (articleId) => (state) =>
  state.annotations.annotations.filter(annotation => annotation.article === articleId)
export const selectAnnotationById = (id) => (state) =>
  state.annotations.annotations.find(annotation => annotation._id === id) || state.annotations.currentAnnotation

export default annotationsSlice.reducer
