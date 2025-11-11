import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { sourcesAPI } from '../../api/sourcesAPI'

// Async thunks
export const fetchSources = createAsyncThunk(
  'sources/fetchSources',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.getSources(params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch sources')
    }
  }
)

export const fetchSourceById = createAsyncThunk(
  'sources/fetchSourceById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.getSourceById(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch source')
    }
  }
)

export const createSource = createAsyncThunk(
  'sources/createSource',
  async (sourceData, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.createSource(sourceData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create source')
    }
  }
)

export const updateSource = createAsyncThunk(
  'sources/updateSource',
  async ({ id, sourceData }, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.updateSource(id, sourceData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update source')
    }
  }
)

export const deleteSource = createAsyncThunk(
  'sources/deleteSource',
  async (id, { rejectWithValue }) => {
    try {
      await sourcesAPI.deleteSource(id)
      return id
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete source')
    }
  }
)

export const rateSource = createAsyncThunk(
  'sources/rateSource',
  async ({ id, ratingData }, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.rateSource(id, ratingData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to rate source')
    }
  }
)

export const flagSource = createAsyncThunk(
  'sources/flagSource',
  async ({ id, reason }, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.flagSource(id, reason)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to flag source')
    }
  }
)

export const fetchSourcesByCategory = createAsyncThunk(
  'sources/fetchSourcesByCategory',
  async ({ category, params = {} }, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.getSourcesByCategory(category, params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch sources by category')
    }
  }
)

export const fetchSourcesByReliability = createAsyncThunk(
  'sources/fetchSourcesByReliability',
  async ({ minScore, params = {} }, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.getSourcesByReliability(minScore, params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch sources by reliability')
    }
  }
)

export const fetchSourceStats = createAsyncThunk(
  'sources/fetchSourceStats',
  async (id, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.getSourceStats(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch source stats')
    }
  }
)

export const fetchSourceReliabilityScore = createAsyncThunk(
  'sources/fetchSourceReliabilityScore',
  async (id, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.getSourceReliabilityScore(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch source reliability score')
    }
  }
)

export const fetchSourceCategories = createAsyncThunk(
  'sources/fetchSourceCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.getSourceCategories()
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch source categories')
    }
  }
)

export const fetchPopularSourceTags = createAsyncThunk(
  'sources/fetchPopularSourceTags',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.getPopularSourceTags(params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch popular source tags')
    }
  }
)

export const fetchSourceRecommendations = createAsyncThunk(
  'sources/fetchSourceRecommendations',
  async ({ id, params = {} }, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.getSourceRecommendations(id, params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch source recommendations')
    }
  }
)

export const fetchSourceFeed = createAsyncThunk(
  'sources/fetchSourceFeed',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.getSourceFeed(params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch source feed')
    }
  }
)

export const fetchSourceTimeline = createAsyncThunk(
  'sources/fetchSourceTimeline',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.getSourceTimeline(params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch source timeline')
    }
  }
)

export const exportSource = createAsyncThunk(
  'sources/exportSource',
  async ({ id, format = 'pdf' }, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.exportSource(id, format)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to export source')
    }
  }
)

export const fetchSourceAnalytics = createAsyncThunk(
  'sources/fetchSourceAnalytics',
  async (id, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.getSourceAnalytics(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch source analytics')
    }
  }
)

export const fetchSourceInsights = createAsyncThunk(
  'sources/fetchSourceInsights',
  async (id, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.getSourceInsights(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch source insights')
    }
  }
)

export const fetchSourceImpactScore = createAsyncThunk(
  'sources/fetchSourceImpactScore',
  async (id, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.getSourceImpactScore(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch source impact score')
    }
  }
)

export const fetchSourceCredibilityScore = createAsyncThunk(
  'sources/fetchSourceCredibilityScore',
  async (id, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.getSourceCredibilityScore(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch source credibility score')
    }
  }
)

export const fetchSourceVerificationStatus = createAsyncThunk(
  'sources/fetchSourceVerificationStatus',
  async (id, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.getSourceVerificationStatus(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch source verification status')
    }
  }
)

export const updateSourceVerificationStatus = createAsyncThunk(
  'sources/updateSourceVerificationStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.updateSourceVerificationStatus(id, status)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update source verification status')
    }
  }
)

export const fetchSourceModerationHistory = createAsyncThunk(
  'sources/fetchSourceModerationHistory',
  async (id, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.getSourceModerationHistory(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch source moderation history')
    }
  }
)

export const fetchSourceDisputeHistory = createAsyncThunk(
  'sources/fetchSourceDisputeHistory',
  async (id, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.getSourceDisputeHistory(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch source dispute history')
    }
  }
)

export const disputeSource = createAsyncThunk(
  'sources/disputeSource',
  async ({ id, disputeData }, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.disputeSource(id, disputeData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to dispute source')
    }
  }
)

export const resolveSourceDispute = createAsyncThunk(
  'sources/resolveSourceDispute',
  async ({ id, resolutionData }, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.resolveSourceDispute(id, resolutionData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to resolve source dispute')
    }
  }
)

export const fetchSourceCollaboration = createAsyncThunk(
  'sources/fetchSourceCollaboration',
  async (id, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.getSourceCollaboration(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch source collaboration')
    }
  }
)

export const inviteSourceCollaborator = createAsyncThunk(
  'sources/inviteSourceCollaborator',
  async ({ id, collaboratorData }, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.inviteCollaborator(id, collaboratorData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to invite source collaborator')
    }
  }
)

export const removeSourceCollaborator = createAsyncThunk(
  'sources/removeSourceCollaborator',
  async ({ id, collaboratorId }, { rejectWithValue }) => {
    try {
      await sourcesAPI.removeCollaborator(id, collaboratorId)
      return { id, collaboratorId }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to remove source collaborator')
    }
  }
)

export const fetchSourceVersionHistory = createAsyncThunk(
  'sources/fetchSourceVersionHistory',
  async (id, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.getSourceVersionHistory(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch source version history')
    }
  }
)

export const restoreSourceVersion = createAsyncThunk(
  'sources/restoreSourceVersion',
  async ({ id, versionId }, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.restoreSourceVersion(id, versionId)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to restore source version')
    }
  }
)

export const fetchSourceDiff = createAsyncThunk(
  'sources/fetchSourceDiff',
  async ({ id, version1, version2 }, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.getSourceDiff(id, version1, version2)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch source diff')
    }
  }
)

export const fetchSourceMetadata = createAsyncThunk(
  'sources/fetchSourceMetadata',
  async (id, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.getSourceMetadata(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch source metadata')
    }
  }
)

export const updateSourceMetadata = createAsyncThunk(
  'sources/updateSourceMetadata',
  async ({ id, metadata }, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.updateSourceMetadata(id, metadata)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update source metadata')
    }
  }
)

export const fetchSourceRelationships = createAsyncThunk(
  'sources/fetchSourceRelationships',
  async (id, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.getSourceRelationships(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch source relationships')
    }
  }
)

export const createSourceRelationship = createAsyncThunk(
  'sources/createSourceRelationship',
  async ({ id, relationshipData }, { rejectWithValue }) => {
    try {
      const response = await sourcesAPI.createSourceRelationship(id, relationshipData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create source relationship')
    }
  }
)

export const deleteSourceRelationship = createAsyncThunk(
  'sources/deleteSourceRelationship',
  async ({ id, relationshipId }, { rejectWithValue }) => {
    try {
      await sourcesAPI.deleteSourceRelationship(id, relationshipId)
      return { id, relationshipId }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete source relationship')
    }
  }
)

const initialState = {
  sources: [],
  currentSource: null,
  categorySources: [],
  reliabilitySources: [],
  sourceStats: {},
  sourceReliabilityScores: {},
  sourceVerificationStatuses: {},
  sourceCategories: [],
  popularSourceTags: [],
  sourceRecommendations: [],
  sourceFeed: [],
  sourceTimeline: [],
  sourceAnalytics: {},
  sourceInsights: {},
  sourceImpactScores: {},
  sourceCredibilityScores: {},
  sourceModerationHistories: {},
  sourceDisputeHistories: {},
  sourceCollaborations: {},
  sourceVersionHistories: {},
  sourceDiffs: {},
  sourceMetadata: {},
  sourceRelationships: {},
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
    reliability: '',
    verificationStatus: '',
    search: '',
    sort: 'recent',
  },
}

const sourcesSlice = createSlice({
  name: 'sources',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    clearCurrentSource: (state) => {
      state.currentSource = null
    },
    clearCategorySources: (state) => {
      state.categorySources = []
    },
    clearReliabilitySources: (state) => {
      state.reliabilitySources = []
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
      state.pagination.page = 1
    },
    clearFilters: (state) => {
      state.filters = {
        category: '',
        reliability: '',
        verificationStatus: '',
        search: '',
        sort: 'recent',
      }
      state.pagination.page = 1
    },
    setPage: (state, action) => {
      state.pagination.page = action.payload
    },
    updateSourceInList: (state, action) => {
      const index = state.sources.findIndex(source => source._id === action.payload._id)
      if (index !== -1) {
        state.sources[index] = action.payload
      }
    },
    removeSourceFromList: (state, action) => {
      state.sources = state.sources.filter(source => source._id !== action.payload)
    },
    updateSourceReliabilityScore: (state, action) => {
      const { sourceId, score } = action.payload
      state.sourceReliabilityScores[sourceId] = score
      const sourceIndex = state.sources.findIndex(source => source._id === sourceId)
      if (sourceIndex !== -1) {
        state.sources[sourceIndex].reliabilityScore = score
      }
    },
    setSourceVerificationStatus: (state, action) => {
      const { sourceId, status } = action.payload
      state.sourceVerificationStatuses[sourceId] = status
      const sourceIndex = state.sources.findIndex(source => source._id === sourceId)
      if (sourceIndex !== -1) {
        state.sources[sourceIndex].verificationStatus = status
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSources.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchSources.fulfilled, (state, action) => {
        state.isLoading = false
        state.sources = action.payload.data || []
        state.pagination = action.payload.pagination || state.pagination
      })
      .addCase(fetchSources.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      .addCase(fetchSourceById.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchSourceById.fulfilled, (state, action) => {
        state.isLoading = false
        state.currentSource = action.payload.data || null
      })
      .addCase(fetchSourceById.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      .addCase(createSource.pending, (state) => {
        state.isCreating = true
        state.error = null
      })
      .addCase(createSource.fulfilled, (state, action) => {
        state.isCreating = false
        state.sources.unshift(action.payload.data)
        state.pagination.total += 1
      })
      .addCase(createSource.rejected, (state, action) => {
        state.isCreating = false
        state.error = action.payload
      })
      .addCase(updateSource.pending, (state) => {
        state.isUpdating = true
        state.error = null
      })
      .addCase(updateSource.fulfilled, (state, action) => {
        state.isUpdating = false
        const updatedSource = action.payload.data
        state.currentSource = updatedSource
        const index = state.sources.findIndex(source => source._id === updatedSource._id)
        if (index !== -1) {
          state.sources[index] = updatedSource
        }
      })
      .addCase(updateSource.rejected, (state, action) => {
        state.isUpdating = false
        state.error = action.payload
      })
      .addCase(deleteSource.pending, (state) => {
        state.isDeleting = true
        state.error = null
      })
      .addCase(deleteSource.fulfilled, (state, action) => {
        state.isDeleting = false
        const deletedId = action.payload
        state.sources = state.sources.filter(source => source._id !== deletedId)
        state.pagination.total -= 1
        if (state.currentSource && state.currentSource._id === deletedId) {
          state.currentSource = null
        }
      })
      .addCase(deleteSource.rejected, (state, action) => {
        state.isDeleting = false
        state.error = action.payload
      })
      .addCase(rateSource.fulfilled, (state, action) => {
        const updatedSource = action.payload.data
        state.currentSource = updatedSource
        const index = state.sources.findIndex(source => source._id === updatedSource._id)
        if (index !== -1) {
          state.sources[index] = updatedSource
        }
      })
      .addCase(flagSource.fulfilled, (state, action) => {
        const updatedSource = action.payload.data
        state.currentSource = updatedSource
        const index = state.sources.findIndex(source => source._id === updatedSource._id)
        if (index !== -1) {
          state.sources[index] = updatedSource
        }
      })
      .addCase(fetchSourcesByCategory.fulfilled, (state, action) => {
        state.categorySources = action.payload.data || []
      })
      .addCase(fetchSourcesByReliability.fulfilled, (state, action) => {
        state.reliabilitySources = action.payload.data || []
      })
      .addCase(fetchSourceStats.fulfilled, (state, action) => {
        const { sourceId, stats } = action.payload.data
        state.sourceStats[sourceId] = stats
      })
      .addCase(fetchSourceReliabilityScore.fulfilled, (state, action) => {
        const { sourceId, score } = action.payload.data
        state.sourceReliabilityScores[sourceId] = score
      })
      .addCase(fetchSourceCategories.fulfilled, (state, action) => {
        state.sourceCategories = action.payload.data || []
      })
      .addCase(fetchPopularSourceTags.fulfilled, (state, action) => {
        state.popularSourceTags = action.payload.data || []
      })
      .addCase(fetchSourceRecommendations.fulfilled, (state, action) => {
        state.sourceRecommendations = action.payload.data || []
      })
      .addCase(fetchSourceFeed.fulfilled, (state, action) => {
        state.sourceFeed = action.payload.data || []
      })
      .addCase(fetchSourceTimeline.fulfilled, (state, action) => {
        state.sourceTimeline = action.payload.data || []
      })
      .addCase(fetchSourceAnalytics.fulfilled, (state, action) => {
        const { sourceId, analytics } = action.payload.data
        state.sourceAnalytics[sourceId] = analytics
      })
      .addCase(fetchSourceInsights.fulfilled, (state, action) => {
        const { sourceId, insights } = action.payload.data
        state.sourceInsights[sourceId] = insights
      })
      .addCase(fetchSourceImpactScore.fulfilled, (state, action) => {
        const { sourceId, score } = action.payload.data
        state.sourceImpactScores[sourceId] = score
      })
      .addCase(fetchSourceCredibilityScore.fulfilled, (state, action) => {
        const { sourceId, score } = action.payload.data
        state.sourceCredibilityScores[sourceId] = score
      })
      .addCase(fetchSourceVerificationStatus.fulfilled, (state, action) => {
        const { sourceId, status } = action.payload.data
        state.sourceVerificationStatuses[sourceId] = status
      })
      .addCase(updateSourceVerificationStatus.fulfilled, (state, action) => {
        const { sourceId, status } = action.payload.data
        state.sourceVerificationStatuses[sourceId] = status
      })
      .addCase(fetchSourceModerationHistory.fulfilled, (state, action) => {
        const { sourceId, history } = action.payload.data
        state.sourceModerationHistories[sourceId] = history
      })
      .addCase(fetchSourceDisputeHistory.fulfilled, (state, action) => {
        const { sourceId, history } = action.payload.data
        state.sourceDisputeHistories[sourceId] = history
      })
      .addCase(disputeSource.fulfilled, (state, action) => {
        const updatedSource = action.payload.data
        state.currentSource = updatedSource
        const index = state.sources.findIndex(source => source._id === updatedSource._id)
        if (index !== -1) {
          state.sources[index] = updatedSource
        }
      })
      .addCase(resolveSourceDispute.fulfilled, (state, action) => {
        const updatedSource = action.payload.data
        state.currentSource = updatedSource
        const index = state.sources.findIndex(source => source._id === updatedSource._id)
        if (index !== -1) {
          state.sources[index] = updatedSource
        }
      })
      .addCase(fetchSourceCollaboration.fulfilled, (state, action) => {
        const { sourceId, collaboration } = action.payload.data
        state.sourceCollaborations[sourceId] = collaboration
      })
      .addCase(inviteSourceCollaborator.fulfilled, (state, action) => {
        const { sourceId, collaboration } = action.payload.data
        state.sourceCollaborations[sourceId] = collaboration
      })
      .addCase(removeSourceCollaborator.fulfilled, (state, action) => {
        const { sourceId, collaboration } = action.payload.data
        state.sourceCollaborations[sourceId] = collaboration
      })
      .addCase(fetchSourceVersionHistory.fulfilled, (state, action) => {
        const { sourceId, history } = action.payload.data
        state.sourceVersionHistories[sourceId] = history
      })
      .addCase(restoreSourceVersion.fulfilled, (state, action) => {
        const updatedSource = action.payload.data
        state.currentSource = updatedSource
        const index = state.sources.findIndex(source => source._id === updatedSource._id)
        if (index !== -1) {
          state.sources[index] = updatedSource
        }
      })
      .addCase(fetchSourceDiff.fulfilled, (state, action) => {
        const { sourceId, diff } = action.payload.data
        state.sourceDiffs[sourceId] = diff
      })
      .addCase(fetchSourceMetadata.fulfilled, (state, action) => {
        const { sourceId, metadata } = action.payload.data
        state.sourceMetadata[sourceId] = metadata
      })
      .addCase(updateSourceMetadata.fulfilled, (state, action) => {
        const { sourceId, metadata } = action.payload.data
        state.sourceMetadata[sourceId] = metadata
      })
      .addCase(fetchSourceRelationships.fulfilled, (state, action) => {
        const { sourceId, relationships } = action.payload.data
        state.sourceRelationships[sourceId] = relationships
      })
      .addCase(createSourceRelationship.fulfilled, (state, action) => {
        const { sourceId, relationships } = action.payload.data
        state.sourceRelationships[sourceId] = relationships
      })
      .addCase(deleteSourceRelationship.fulfilled, (state, action) => {
        const { sourceId, relationships } = action.payload.data
        state.sourceRelationships[sourceId] = relationships
      })
  },
})

export const {
  clearError,
  clearCurrentSource,
  clearCategorySources,
  clearReliabilitySources,
  setFilters,
  clearFilters,
  setPage,
  updateSourceInList,
  removeSourceFromList,
  updateSourceReliabilityScore,
  setSourceVerificationStatus,
} = sourcesSlice.actions

// Selectors
export const selectSources = (state) => state.sources.sources
export const selectCurrentSource = (state) => state.sources.currentSource
export const selectCategorySources = (state) => state.sources.categorySources
export const selectReliabilitySources = (state) => state.sources.reliabilitySources
export const selectSourceStats = (state) => state.sources.sourceStats
export const selectSourceReliabilityScores = (state) => state.sources.sourceReliabilityScores
export const selectSourceVerificationStatuses = (state) => state.sources.sourceVerificationStatuses
export const selectSourceCategories = (state) => state.sources.sourceCategories
export const selectPopularSourceTags = (state) => state.sources.popularSourceTags
export const selectSourceRecommendations = (state) => state.sources.sourceRecommendations
export const selectSourceFeed = (state) => state.sources.sourceFeed
export const selectSourceTimeline = (state) => state.sources.sourceTimeline
export const selectSourceAnalytics = (state) => state.sources.sourceAnalytics
export const selectSourceInsights = (state) => state.sources.sourceInsights
export const selectSourceImpactScores = (state) => state.sources.sourceImpactScores
export const selectSourceCredibilityScores = (state) => state.sources.sourceCredibilityScores
export const selectSourceModerationHistories = (state) => state.sources.sourceModerationHistories
export const selectSourceDisputeHistories = (state) => state.sources.sourceDisputeHistories
export const selectSourceCollaborations = (state) => state.sources.sourceCollaborations
export const selectSourceVersionHistories = (state) => state.sources.sourceVersionHistories
export const selectSourceDiffs = (state) => state.sources.sourceDiffs
export const selectSourceMetadata = (state) => state.sources.sourceMetadata
export const selectSourceRelationships = (state) => state.sources.sourceRelationships
export const selectSourcesLoading = (state) => state.sources.isLoading
export const selectSourcesCreating = (state) => state.sources.isCreating
export const selectSourcesUpdating = (state) => state.sources.isUpdating
export const selectSourcesDeleting = (state) => state.sources.isDeleting
export const selectSourcesError = (state) => state.sources.error
export const selectSourcesPagination = (state) => state.sources.pagination
export const selectSourcesFilters = (state) => state.sources.filters
export const selectSourcesByCategory = (category) => (state) =>
  state.sources.sources.filter(source => source.category === category)
export const selectSourceById = (id) => (state) =>
  state.sources.sources.find(source => source._id === id) || state.sources.currentSource

export default sourcesSlice.reducer

 