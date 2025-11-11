import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { votesAPI } from '../../api/votesAPI'

// Async thunks
export const fetchVotes = createAsyncThunk(
  'votes/fetchVotes',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVotes(params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch votes')
    }
  }
)

export const fetchVoteById = createAsyncThunk(
  'votes/fetchVoteById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVoteById(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch vote')
    }
  }
)

export const createVote = createAsyncThunk(
  'votes/createVote',
  async (voteData, { rejectWithValue }) => {
    try {
      const response = await votesAPI.createVote(voteData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create vote')
    }
  }
)

export const updateVote = createAsyncThunk(
  'votes/updateVote',
  async ({ id, voteData }, { rejectWithValue }) => {
    try {
      const response = await votesAPI.updateVote(id, voteData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update vote')
    }
  }
)

export const deleteVote = createAsyncThunk(
  'votes/deleteVote',
  async (id, { rejectWithValue }) => {
    try {
      await votesAPI.deleteVote(id)
      return id
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete vote')
    }
  }
)

export const fetchVotesByUser = createAsyncThunk(
  'votes/fetchVotesByUser',
  async ({ userId, params = {} }, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVotesByUser(userId, params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch user votes')
    }
  }
)

export const fetchVotesByArticle = createAsyncThunk(
  'votes/fetchVotesByArticle',
  async ({ articleId, params = {} }, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVotesByArticle(articleId, params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch article votes')
    }
  }
)

export const fetchVotesByAnnotation = createAsyncThunk(
  'votes/fetchVotesByAnnotation',
  async ({ annotationId, params = {} }, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVotesByAnnotation(annotationId, params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch annotation votes')
    }
  }
)

export const fetchVotesBySource = createAsyncThunk(
  'votes/fetchVotesBySource',
  async ({ sourceId, params = {} }, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVotesBySource(sourceId, params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch source votes')
    }
  }
)

export const fetchVoteStats = createAsyncThunk(
  'votes/fetchVoteStats',
  async (id, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVoteStats(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch vote stats')
    }
  }
)

export const fetchVoteHistory = createAsyncThunk(
  'votes/fetchVoteHistory',
  async (id, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVoteHistory(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch vote history')
    }
  }
)

export const fetchVoteAnalytics = createAsyncThunk(
  'votes/fetchVoteAnalytics',
  async (id, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVoteAnalytics(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch vote analytics')
    }
  }
)

export const fetchVoteInsights = createAsyncThunk(
  'votes/fetchVoteInsights',
  async (id, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVoteInsights(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch vote insights')
    }
  }
)

export const fetchVoteImpactScore = createAsyncThunk(
  'votes/fetchVoteImpactScore',
  async (id, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVoteImpactScore(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch vote impact score')
    }
  }
)

export const fetchVoteCredibilityScore = createAsyncThunk(
  'votes/fetchVoteCredibilityScore',
  async (id, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVoteCredibilityScore(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch vote credibility score')
    }
  }
)

export const fetchVoteVerificationStatus = createAsyncThunk(
  'votes/fetchVoteVerificationStatus',
  async (id, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVoteVerificationStatus(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch vote verification status')
    }
  }
)

export const updateVoteVerificationStatus = createAsyncThunk(
  'votes/updateVoteVerificationStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const response = await votesAPI.updateVoteVerificationStatus(id, status)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update vote verification status')
    }
  }
)

export const fetchVoteModerationHistory = createAsyncThunk(
  'votes/fetchVoteModerationHistory',
  async (id, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVoteModerationHistory(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch vote moderation history')
    }
  }
)

export const fetchVoteDisputeHistory = createAsyncThunk(
  'votes/fetchVoteDisputeHistory',
  async (id, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVoteDisputeHistory(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch vote dispute history')
    }
  }
)

export const disputeVote = createAsyncThunk(
  'votes/disputeVote',
  async ({ id, disputeData }, { rejectWithValue }) => {
    try {
      const response = await votesAPI.disputeVote(id, disputeData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to dispute vote')
    }
  }
)

export const resolveVoteDispute = createAsyncThunk(
  'votes/resolveVoteDispute',
  async ({ id, resolutionData }, { rejectWithValue }) => {
    try {
      const response = await votesAPI.resolveVoteDispute(id, resolutionData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to resolve vote dispute')
    }
  }
)

export const fetchVoteCollaboration = createAsyncThunk(
  'votes/fetchVoteCollaboration',
  async (id, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVoteCollaboration(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch vote collaboration')
    }
  }
)

export const inviteVoteCollaborator = createAsyncThunk(
  'votes/inviteVoteCollaborator',
  async ({ id, collaboratorData }, { rejectWithValue }) => {
    try {
      const response = await votesAPI.inviteCollaborator(id, collaboratorData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to invite vote collaborator')
    }
  }
)

export const removeVoteCollaborator = createAsyncThunk(
  'votes/removeVoteCollaborator',
  async ({ id, collaboratorId }, { rejectWithValue }) => {
    try {
      await votesAPI.removeCollaborator(id, collaboratorId)
      return { id, collaboratorId }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to remove vote collaborator')
    }
  }
)

export const fetchVoteVersionHistory = createAsyncThunk(
  'votes/fetchVoteVersionHistory',
  async (id, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVoteVersionHistory(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch vote version history')
    }
  }
)

export const restoreVoteVersion = createAsyncThunk(
  'votes/restoreVoteVersion',
  async ({ id, versionId }, { rejectWithValue }) => {
    try {
      const response = await votesAPI.restoreVoteVersion(id, versionId)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to restore vote version')
    }
  }
)

export const fetchVoteDiff = createAsyncThunk(
  'votes/fetchVoteDiff',
  async ({ id, version1, version2 }, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVoteDiff(id, version1, version2)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch vote diff')
    }
  }
)

export const fetchVoteMetadata = createAsyncThunk(
  'votes/fetchVoteMetadata',
  async (id, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVoteMetadata(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch vote metadata')
    }
  }
)

export const updateVoteMetadata = createAsyncThunk(
  'votes/updateVoteMetadata',
  async ({ id, metadata }, { rejectWithValue }) => {
    try {
      const response = await votesAPI.updateVoteMetadata(id, metadata)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update vote metadata')
    }
  }
)

export const fetchVoteRelationships = createAsyncThunk(
  'votes/fetchVoteRelationships',
  async (id, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVoteRelationships(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch vote relationships')
    }
  }
)

export const createVoteRelationship = createAsyncThunk(
  'votes/createVoteRelationship',
  async ({ id, relationshipData }, { rejectWithValue }) => {
    try {
      const response = await votesAPI.createVoteRelationship(id, relationshipData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create vote relationship')
    }
  }
)

export const deleteVoteRelationship = createAsyncThunk(
  'votes/deleteVoteRelationship',
  async ({ id, relationshipId }, { rejectWithValue }) => {
    try {
      await votesAPI.deleteVoteRelationship(id, relationshipId)
      return { id, relationshipId }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete vote relationship')
    }
  }
)

export const fetchVoteRecommendations = createAsyncThunk(
  'votes/fetchVoteRecommendations',
  async ({ id, params = {} }, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVoteRecommendations(id, params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch vote recommendations')
    }
  }
)

export const fetchVoteFeed = createAsyncThunk(
  'votes/fetchVoteFeed',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVoteFeed(params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch vote feed')
    }
  }
)

export const fetchVoteTimeline = createAsyncThunk(
  'votes/fetchVoteTimeline',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVoteTimeline(params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch vote timeline')
    }
  }
)

export const exportVote = createAsyncThunk(
  'votes/exportVote',
  async ({ id, format = 'pdf' }, { rejectWithValue }) => {
    try {
      const response = await votesAPI.exportVote(id, format)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to export vote')
    }
  }
)

export const fetchVoteCategories = createAsyncThunk(
  'votes/fetchVoteCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVoteCategories()
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch vote categories')
    }
  }
)

export const fetchPopularVoteTags = createAsyncThunk(
  'votes/fetchPopularVoteTags',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getPopularVoteTags(params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch popular vote tags')
    }
  }
)

export const fetchVoteTags = createAsyncThunk(
  'votes/fetchVoteTags',
  async (id, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVoteTags(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch vote tags')
    }
  }
)

export const updateVoteTags = createAsyncThunk(
  'votes/updateVoteTags',
  async ({ id, tags }, { rejectWithValue }) => {
    try {
      const response = await votesAPI.updateVoteTags(id, tags)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update vote tags')
    }
  }
)

export const fetchVoteComments = createAsyncThunk(
  'votes/fetchVoteComments',
  async ({ id, params = {} }, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVoteComments(id, params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch vote comments')
    }
  }
)

export const addVoteComment = createAsyncThunk(
  'votes/addVoteComment',
  async ({ id, commentData }, { rejectWithValue }) => {
    try {
      const response = await votesAPI.addComment(id, commentData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add vote comment')
    }
  }
)

export const fetchVoteReplies = createAsyncThunk(
  'votes/fetchVoteReplies',
  async ({ id, params = {} }, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVoteReplies(id, params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch vote replies')
    }
  }
)

export const replyToVote = createAsyncThunk(
  'votes/replyToVote',
  async ({ id, replyData }, { rejectWithValue }) => {
    try {
      const response = await votesAPI.replyToVote(id, replyData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to reply to vote')
    }
  }
)

export const fetchVoteEvidence = createAsyncThunk(
  'votes/fetchVoteEvidence',
  async (id, { rejectWithValue }) => {
    try {
      const response = await votesAPI.getVoteEvidence(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch vote evidence')
    }
  }
)

export const addVoteEvidence = createAsyncThunk(
  'votes/addVoteEvidence',
  async ({ id, evidenceData }, { rejectWithValue }) => {
    try {
      const response = await votesAPI.addEvidence(id, evidenceData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add vote evidence')
    }
  }
)

const initialState = {
  votes: [],
  currentVote: null,
  userVotes: [],
  articleVotes: [],
  annotationVotes: [],
  sourceVotes: [],
  voteStats: {},
  voteHistories: {},
  voteAnalytics: {},
  voteInsights: {},
  voteImpactScores: {},
  voteCredibilityScores: {},
  voteVerificationStatuses: {},
  voteModerationHistories: {},
  voteDisputeHistories: {},
  voteCollaborations: {},
  voteVersionHistories: {},
  voteDiffs: {},
  voteMetadata: {},
  voteRelationships: {},
  voteRecommendations: [],
  voteFeed: [],
  voteTimeline: [],
  voteCategories: [],
  popularVoteTags: [],
  voteTags: {},
  voteComments: {},
  voteReplies: {},
  voteEvidence: {},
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
    targetType: '',
    targetId: '',
    voteType: '',
    user: '',
    search: '',
    sort: 'recent',
  },
}

const votesSlice = createSlice({
  name: 'votes',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    clearCurrentVote: (state) => {
      state.currentVote = null
    },
    clearUserVotes: (state) => {
      state.userVotes = []
    },
    clearArticleVotes: (state) => {
      state.articleVotes = []
    },
    clearAnnotationVotes: (state) => {
      state.annotationVotes = []
    },
    clearSourceVotes: (state) => {
      state.sourceVotes = []
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
      state.pagination.page = 1 // Reset to first page when filters change
    },
    clearFilters: (state) => {
      state.filters = {
        targetType: '',
        targetId: '',
        voteType: '',
        user: '',
        search: '',
        sort: 'recent',
      }
      state.pagination.page = 1
    },
    setPage: (state, action) => {
      state.pagination.page = action.payload
    },
    updateVoteInList: (state, action) => {
      const index = state.votes.findIndex(vote => vote._id === action.payload._id)
      if (index !== -1) {
        state.votes[index] = action.payload
      }
    },
    removeVoteFromList: (state, action) => {
      state.votes = state.votes.filter(vote => vote._id !== action.payload)
    },
    setVoteVerificationStatus: (state, action) => {
      const { voteId, status } = action.payload
      state.voteVerificationStatuses[voteId] = status
      
      // Update the vote in the list if it exists
      const voteIndex = state.votes.findIndex(vote => vote._id === voteId)
      if (voteIndex !== -1) {
        state.votes[voteIndex].verificationStatus = status
      }
    },
  },
  extraReducers: (builder) => {
    // Fetch votes
    builder
      .addCase(fetchVotes.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchVotes.fulfilled, (state, action) => {
        state.isLoading = false
        state.votes = action.payload.data || []
        state.pagination = action.payload.pagination || state.pagination
      })
      .addCase(fetchVotes.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })

    // Fetch vote by ID
    builder
      .addCase(fetchVoteById.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchVoteById.fulfilled, (state, action) => {
        state.isLoading = false
        state.currentVote = action.payload.data || null
      })
      .addCase(fetchVoteById.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })

    // Create vote
    builder
      .addCase(createVote.pending, (state) => {
        state.isCreating = true
        state.error = null
      })
      .addCase(createVote.fulfilled, (state, action) => {
        state.isCreating = false
        state.votes.unshift(action.payload.data)
        state.pagination.total += 1
      })
      .addCase(createVote.rejected, (state, action) => {
        state.isCreating = false
        state.error = action.payload
      })

    // Update vote
    builder
      .addCase(updateVote.pending, (state) => {
        state.isUpdating = true
        state.error = null
      })
      .addCase(updateVote.fulfilled, (state, action) => {
        state.isUpdating = false
        const updatedVote = action.payload.data
        state.currentVote = updatedVote
        
        // Update in votes list
        const index = state.votes.findIndex(vote => vote._id === updatedVote._id)
        if (index !== -1) {
          state.votes[index] = updatedVote
        }
      })
      .addCase(updateVote.rejected, (state, action) => {
        state.isUpdating = false
        state.error = action.payload
      })

    // Delete vote
    builder
      .addCase(deleteVote.pending, (state) => {
        state.isDeleting = true
        state.error = null
      })
      .addCase(deleteVote.fulfilled, (state, action) => {
        state.isDeleting = false
        const deletedId = action.payload
        state.votes = state.votes.filter(vote => vote._id !== deletedId)
        state.pagination.total -= 1
        
        if (state.currentVote && state.currentVote._id === deletedId) {
          state.currentVote = null
        }
      })
      .addCase(deleteVote.rejected, (state, action) => {
        state.isDeleting = false
        state.error = action.payload
      })

    // Fetch votes by user
    builder
      .addCase(fetchVotesByUser.fulfilled, (state, action) => {
        state.userVotes = action.payload.data || []
      })

    // Fetch votes by article
    builder
      .addCase(fetchVotesByArticle.fulfilled, (state, action) => {
        state.articleVotes = action.payload.data || []
      })

    // Fetch votes by annotation
    builder
      .addCase(fetchVotesByAnnotation.fulfilled, (state, action) => {
        state.annotationVotes = action.payload.data || []
      })

    // Fetch votes by source
    builder
      .addCase(fetchVotesBySource.fulfilled, (state, action) => {
        state.sourceVotes = action.payload.data || []
      })

    // Fetch vote stats
    builder
      .addCase(fetchVoteStats.fulfilled, (state, action) => {
        const { voteId, stats } = action.payload.data
        state.voteStats[voteId] = stats
      })

    // Fetch vote history
    builder
      .addCase(fetchVoteHistory.fulfilled, (state, action) => {
        const { voteId, history } = action.payload.data
        state.voteHistories[voteId] = history
      })

    // Fetch vote analytics
    builder
      .addCase(fetchVoteAnalytics.fulfilled, (state, action) => {
        const { voteId, analytics } = action.payload.data
        state.voteAnalytics[voteId] = analytics
      })

    // Fetch vote insights
    builder
      .addCase(fetchVoteInsights.fulfilled, (state, action) => {
        const { voteId, insights } = action.payload.data
        state.voteInsights[voteId] = insights
      })

    // Fetch vote impact score
    builder
      .addCase(fetchVoteImpactScore.fulfilled, (state, action) => {
        const { voteId, score } = action.payload.data
        state.voteImpactScores[voteId] = score
      })

    // Fetch vote credibility score
    builder
      .addCase(fetchVoteCredibilityScore.fulfilled, (state, action) => {
        const { voteId, score } = action.payload.data
        state.voteCredibilityScores[voteId] = score
      })

    // Fetch vote verification status
    builder
      .addCase(fetchVoteVerificationStatus.fulfilled, (state, action) => {
        const { voteId, status } = action.payload.data
        state.voteVerificationStatuses[voteId] = status
      })

    // Update vote verification status
    builder
      .addCase(updateVoteVerificationStatus.fulfilled, (state, action) => {
        const { voteId, status } = action.payload.data
        state.voteVerificationStatuses[voteId] = status
      })

    // Fetch vote moderation history
    builder
      .addCase(fetchVoteModerationHistory.fulfilled, (state, action) => {
        const { voteId, history } = action.payload.data
        state.voteModerationHistories[voteId] = history
      })

    // Fetch vote dispute history
    builder
      .addCase(fetchVoteDisputeHistory.fulfilled, (state, action) => {
        const { voteId, history } = action.payload.data
        state.voteDisputeHistories[voteId] = history
      })

    // Dispute vote
    builder
      .addCase(disputeVote.fulfilled, (state, action) => {
        const updatedVote = action.payload.data
        state.currentVote = updatedVote
        
        // Update in votes list
        const index = state.votes.findIndex(vote => vote._id === updatedVote._id)
        if (index !== -1) {
          state.votes[index] = updatedVote
        }
      })

    // Resolve vote dispute
    builder
      .addCase(resolveVoteDispute.fulfilled, (state, action) => {
        const updatedVote = action.payload.data
        state.currentVote = updatedVote
        
        // Update in votes list
        const index = state.votes.findIndex(vote => vote._id === updatedVote._id)
        if (index !== -1) {
          state.votes[index] = updatedVote
        }
      })

    // Fetch vote collaboration
    builder
      .addCase(fetchVoteCollaboration.fulfilled, (state, action) => {
        const { voteId, collaboration } = action.payload.data
        state.voteCollaborations[voteId] = collaboration
      })

    // Invite vote collaborator
    builder
      .addCase(inviteVoteCollaborator.fulfilled, (state, action) => {
        const { voteId, collaboration } = action.payload.data
        state.voteCollaborations[voteId] = collaboration
      })

    // Remove vote collaborator
    builder
      .addCase(removeVoteCollaborator.fulfilled, (state, action) => {
        const { voteId, collaboration } = action.payload.data
        state.voteCollaborations[voteId] = collaboration
      })

    // Fetch vote version history
    builder
      .addCase(fetchVoteVersionHistory.fulfilled, (state, action) => {
        const { voteId, history } = action.payload.data
        state.voteVersionHistories[voteId] = history
      })

    // Restore vote version
    builder
      .addCase(restoreVoteVersion.fulfilled, (state, action) => {
        const updatedVote = action.payload.data
        state.currentVote = updatedVote
        
        // Update in votes list
        const index = state.votes.findIndex(vote => vote._id === updatedVote._id)
        if (index !== -1) {
          state.votes[index] = updatedVote
        }
      })

    // Fetch vote diff
    builder
      .addCase(fetchVoteDiff.fulfilled, (state, action) => {
        const { voteId, diff } = action.payload.data
        state.voteDiffs[voteId] = diff
      })

    // Fetch vote metadata
    builder
      .addCase(fetchVoteMetadata.fulfilled, (state, action) => {
        const { voteId, metadata } = action.payload.data
        state.voteMetadata[voteId] = metadata
      })

    // Update vote metadata
    builder
      .addCase(updateVoteMetadata.fulfilled, (state, action) => {
        const { voteId, metadata } = action.payload.data
        state.voteMetadata[voteId] = metadata
      })

    // Fetch vote relationships
    builder
      .addCase(fetchVoteRelationships.fulfilled, (state, action) => {
        const { voteId, relationships } = action.payload.data
        state.voteRelationships[voteId] = relationships
      })

    // Create vote relationship
    builder
      .addCase(createVoteRelationship.fulfilled, (state, action) => {
        const { voteId, relationships } = action.payload.data
        state.voteRelationships[voteId] = relationships
      })

    // Delete vote relationship
    builder
      .addCase(deleteVoteRelationship.fulfilled, (state, action) => {
        const { voteId, relationships } = action.payload.data
        state.voteRelationships[voteId] = relationships
      })

    // Fetch vote recommendations
    builder
      .addCase(fetchVoteRecommendations.fulfilled, (state, action) => {
        state.voteRecommendations = action.payload.data || []
      })

    // Fetch vote feed
    builder
      .addCase(fetchVoteFeed.fulfilled, (state, action) => {
        state.voteFeed = action.payload.data || []
      })

    // Fetch vote timeline
    builder
      .addCase(fetchVoteTimeline.fulfilled, (state, action) => {
        state.voteTimeline = action.payload.data || []
      })

    // Fetch vote categories
    builder
      .addCase(fetchVoteCategories.fulfilled, (state, action) => {
        state.voteCategories = action.payload.data || []
      })

    // Fetch popular vote tags
    builder
      .addCase(fetchPopularVoteTags.fulfilled, (state, action) => {
        state.popularVoteTags = action.payload.data || []
      })

    // Fetch vote tags
    builder
      .addCase(fetchVoteTags.fulfilled, (state, action) => {
        const { voteId, tags } = action.payload.data
        state.voteTags[voteId] = tags
      })

    // Update vote tags
    builder
      .addCase(updateVoteTags.fulfilled, (state, action) => {
        const { voteId, tags } = action.payload.data
        state.voteTags[voteId] = tags
      })

    // Fetch vote comments
    builder
      .addCase(fetchVoteComments.fulfilled, (state, action) => {
        const { voteId, comments } = action.payload.data
        state.voteComments[voteId] = comments
      })

    // Add vote comment
    builder
      .addCase(addVoteComment.fulfilled, (state, action) => {
        const { voteId, comments } = action.payload.data
        state.voteComments[voteId] = comments
      })

    // Fetch vote replies
    builder
      .addCase(fetchVoteReplies.fulfilled, (state, action) => {
        const { voteId, replies } = action.payload.data
        state.voteReplies[voteId] = replies
      })

    // Reply to vote
    builder
      .addCase(replyToVote.fulfilled, (state, action) => {
        const { voteId, replies } = action.payload.data
        state.voteReplies[voteId] = replies
      })

    // Fetch vote evidence
    builder
      .addCase(fetchVoteEvidence.fulfilled, (state, action) => {
        const { voteId, evidence } = action.payload.data
        state.voteEvidence[voteId] = evidence
      })

    // Add vote evidence
    builder
      .addCase(addVoteEvidence.fulfilled, (state, action) => {
        const { voteId, evidence } = action.payload.data
        state.voteEvidence[voteId] = evidence
      })
  },
})

export const {
  clearError,
  clearCurrentVote,
  clearUserVotes,
  clearArticleVotes,
  clearAnnotationVotes,
  clearSourceVotes,
  setFilters,
  clearFilters,
  setPage,
  updateVoteInList,
  removeVoteFromList,
  setVoteVerificationStatus,
} = votesSlice.actions

// Selectors
export const selectVotes = (state) => state.votes.votes
export const selectCurrentVote = (state) => state.votes.currentVote
export const selectUserVotes = (state) => state.votes.userVotes
export const selectArticleVotes = (state) => state.votes.articleVotes
export const selectAnnotationVotes = (state) => state.votes.annotationVotes
export const selectSourceVotes = (state) => state.votes.sourceVotes
export const selectVoteStats = (state) => state.votes.voteStats
export const selectVoteHistories = (state) => state.votes.voteHistories
export const selectVoteAnalytics = (state) => state.votes.voteAnalytics
export const selectVoteInsights = (state) => state.votes.voteInsights
export const selectVoteImpactScores = (state) => state.votes.voteImpactScores
export const selectVoteCredibilityScores = (state) => state.votes.voteCredibilityScores
export const selectVoteVerificationStatuses = (state) => state.votes.voteVerificationStatuses
export const selectVoteModerationHistories = (state) => state.votes.voteModerationHistories
export const selectVoteDisputeHistories = (state) => state.votes.voteDisputeHistories
export const selectVoteCollaborations = (state) => state.votes.voteCollaborations
export const selectVoteVersionHistories = (state) => state.votes.voteVersionHistories
export const selectVoteDiffs = (state) => state.votes.voteDiffs
export const selectVoteMetadata = (state) => state.votes.voteMetadata
export const selectVoteRelationships = (state) => state.votes.voteRelationships
export const selectVoteRecommendations = (state) => state.votes.voteRecommendations
export const selectVoteFeed = (state) => state.votes.voteFeed
export const selectVoteTimeline = (state) => state.votes.voteTimeline
export const selectVoteCategories = (state) => state.votes.voteCategories
export const selectPopularVoteTags = (state) => state.votes.popularVoteTags
export const selectVoteTags = (state) => state.votes.voteTags
export const selectVoteComments = (state) => state.votes.voteComments
export const selectVoteReplies = (state) => state.votes.voteReplies
export const selectVoteEvidence = (state) => state.votes.voteEvidence
export const selectVotesLoading = (state) => state.votes.isLoading
export const selectVotesCreating = (state) => state.votes.isCreating
export const selectVotesUpdating = (state) => state.votes.isUpdating
export const selectVotesDeleting = (state) => state.votes.isDeleting
export const selectVotesError = (state) => state.votes.error
export const selectVotesPagination = (state) => state.votes.pagination
export const selectVotesFilters = (state) => state.votes.filters
export const selectVotesByTarget = (targetType, targetId) => (state) =>
  state.votes.votes.filter(vote => vote.targetType === targetType && vote.targetId === targetId)
export const selectVoteById = (id) => (state) =>
  state.votes.votes.find(vote => vote._id === id) || state.votes.currentVote

export default votesSlice.reducer
