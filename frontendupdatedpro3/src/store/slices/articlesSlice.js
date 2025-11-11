import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { articlesAPI } from '../../api/articlesAPI'

// Async thunks
export const fetchArticles = createAsyncThunk(
  'articles/fetchArticles',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await articlesAPI.getArticles(params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch articles')
    }
  }
)

export const fetchArticleById = createAsyncThunk(
  'articles/fetchArticleById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await articlesAPI.getArticleById(id)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch article')
    }
  }
)

export const createArticle = createAsyncThunk(
  'articles/createArticle',
  async (articleData, { rejectWithValue }) => {
    try {
      const response = await articlesAPI.createArticle(articleData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create article')
    }
  }
)

export const updateArticle = createAsyncThunk(
  'articles/updateArticle',
  async ({ id, articleData }, { rejectWithValue }) => {
    try {
      const response = await articlesAPI.updateArticle(id, articleData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update article')
    }
  }
)

export const deleteArticle = createAsyncThunk(
  'articles/deleteArticle',
  async (id, { rejectWithValue }) => {
    try {
      await articlesAPI.deleteArticle(id)
      return id
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete article')
    }
  }
)

export const voteOnArticle = createAsyncThunk(
  'articles/voteOnArticle',
  async ({ id, voteType }, { rejectWithValue }) => {
    try {
      const response = await articlesAPI.voteOnArticle(id, voteType)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to vote on article')
    }
  }
)

export const flagArticle = createAsyncThunk(
  'articles/flagArticle',
  async ({ id, reason }, { rejectWithValue }) => {
    try {
      const response = await articlesAPI.flagArticle(id, reason)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to flag article')
    }
  }
)

export const fetchTrendingArticles = createAsyncThunk(
  'articles/fetchTrendingArticles',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await articlesAPI.getTrendingArticles(params)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch trending articles')
    }
  }
)

export const fetchArticlesByCategory = createAsyncThunk(
  'articles/fetchArticlesByCategory',
  async (category, { rejectWithValue }) => {
    try {
      const response = await articlesAPI.getArticlesByCategory(category)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch articles by category')
    }
  }
)

const initialState = {
  articles: [],
  currentArticle: null,
  trendingArticles: [],
  categoryArticles: [],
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
    status: '',
    author: '',
    source: '',
    search: '',
    sort: 'recent',
  },
}

const articlesSlice = createSlice({
  name: 'articles',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    clearCurrentArticle: (state) => {
      state.currentArticle = null
    },
    clearCategoryArticles: (state) => {
      state.categoryArticles = []
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
      state.pagination.page = 1 // Reset to first page when filters change
    },
    clearFilters: (state) => {
      state.filters = initialState.filters
      state.pagination.page = 1
    },
    setPage: (state, action) => {
      state.pagination.page = action.payload
    },
    incrementArticleViews: (state, action) => {
      const article = state.articles.find(a => a._id === action.payload)
      if (article) {
        article.statistics.views += 1
      }
      if (state.currentArticle && state.currentArticle._id === action.payload) {
        state.currentArticle.statistics.views += 1
      }
    },
    updateArticleInList: (state, action) => {
      const { id, updates } = action.payload
      const articleIndex = state.articles.findIndex(a => a._id === id)
      if (articleIndex !== -1) {
        state.articles[articleIndex] = { ...state.articles[articleIndex], ...updates }
      }
      if (state.currentArticle && state.currentArticle._id === id) {
        state.currentArticle = { ...state.currentArticle, ...updates }
      }
    },
    removeArticleFromList: (state, action) => {
      state.articles = state.articles.filter(a => a._id !== action.payload)
      if (state.currentArticle && state.currentArticle._id === action.payload) {
        state.currentArticle = null
      }
    },
  },
  extraReducers: (builder) => {
    // Fetch articles
    builder
      .addCase(fetchArticles.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchArticles.fulfilled, (state, action) => {
        state.isLoading = false
        // Support both shapes: { data: [...], pagination } and { articles: [...], pagination }
        state.articles = action.payload?.data ?? action.payload?.articles ?? []
        state.pagination = action.payload?.pagination ?? state.pagination
        state.error = null
      })
      .addCase(fetchArticles.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })

    // Fetch article by ID
    builder
      .addCase(fetchArticleById.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchArticleById.fulfilled, (state, action) => {
        state.isLoading = false
        state.currentArticle = action.payload?.data?.article ?? action.payload?.article ?? null
        state.error = null
      })
      .addCase(fetchArticleById.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })

    // Create article
    builder
      .addCase(createArticle.pending, (state) => {
        state.isCreating = true
        state.error = null
      })
      .addCase(createArticle.fulfilled, (state, action) => {
        state.isCreating = false
        const newArticle = action.payload?.data?.article ?? action.payload?.article
        if (newArticle) {
          state.articles.unshift(newArticle)
          state.pagination.total += 1
        }
        state.error = null
      })
      .addCase(createArticle.rejected, (state, action) => {
        state.isCreating = false
        state.error = action.payload
      })

    // Update article
    builder
      .addCase(updateArticle.pending, (state) => {
        state.isUpdating = true
        state.error = null
      })
      .addCase(updateArticle.fulfilled, (state, action) => {
        state.isUpdating = false
        const updatedArticle = action.payload?.data?.article ?? action.payload?.article
        const index = state.articles.findIndex(a => a._id === updatedArticle._id)
        if (index !== -1) {
          state.articles[index] = updatedArticle
        }
        if (state.currentArticle && state.currentArticle._id === updatedArticle._id) {
          state.currentArticle = updatedArticle
        }
        state.error = null
      })
      .addCase(updateArticle.rejected, (state, action) => {
        state.isUpdating = false
        state.error = action.payload
      })

    // Delete article
    builder
      .addCase(deleteArticle.pending, (state) => {
        state.isDeleting = true
        state.error = null
      })
      .addCase(deleteArticle.fulfilled, (state, action) => {
        state.isDeleting = false
        state.articles = state.articles.filter(a => a._id !== action.payload)
        state.pagination.total -= 1
        if (state.currentArticle && state.currentArticle._id === action.payload) {
          state.currentArticle = null
        }
        state.error = null
      })
      .addCase(deleteArticle.rejected, (state, action) => {
        state.isDeleting = false
        state.error = action.payload
      })

    // Vote on article
    builder
      .addCase(voteOnArticle.fulfilled, (state, action) => {
        const { article, userVote } = action.payload?.data ?? action.payload
        const index = state.articles.findIndex(a => a._id === article._id)
        if (index !== -1) {
          state.articles[index] = article
        }
        if (state.currentArticle && state.currentArticle._id === article._id) {
          state.currentArticle = article
        }
      })

    // Flag article
    builder
      .addCase(flagArticle.fulfilled, (state, action) => {
        const { article } = action.payload?.data ?? action.payload
        const index = state.articles.findIndex(a => a._id === article._id)
        if (index !== -1) {
          state.articles[index] = article
        }
        if (state.currentArticle && state.currentArticle._id === article._id) {
          state.currentArticle = article
        }
      })

    // Fetch trending articles
    builder
      .addCase(fetchTrendingArticles.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchTrendingArticles.fulfilled, (state, action) => {
        state.isLoading = false
        state.trendingArticles = action.payload?.data?.articles ?? action.payload?.articles ?? []
        state.error = null
      })
      .addCase(fetchTrendingArticles.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })

    // Fetch articles by category
    builder
      .addCase(fetchArticlesByCategory.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchArticlesByCategory.fulfilled, (state, action) => {
        state.isLoading = false
        state.categoryArticles = action.payload?.data?.articles ?? action.payload?.articles ?? []
        state.error = null
      })
      .addCase(fetchArticlesByCategory.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
  },
})

export const {
  clearError,
  clearCurrentArticle,
  clearCategoryArticles,
  setFilters,
  clearFilters,
  setPage,
  incrementArticleViews,
  updateArticleInList,
  removeArticleFromList,
} = articlesSlice.actions

// Selectors
export const selectArticles = (state) => state.articles.articles
export const selectCurrentArticle = (state) => state.articles.currentArticle
export const selectTrendingArticles = (state) => state.articles.trendingArticles
export const selectCategoryArticles = (state) => state.articles.categoryArticles
export const selectArticlesLoading = (state) => state.articles.isLoading
export const selectArticlesCreating = (state) => state.articles.isCreating
export const selectArticlesUpdating = (state) => state.articles.isUpdating
export const selectArticlesDeleting = (state) => state.articles.isDeleting
export const selectArticlesError = (state) => state.articles.error
export const selectArticlesPagination = (state) => state.articles.pagination
export const selectArticlesFilters = (state) => state.articles.filters
export const selectArticlesByCategory = (category) => (state) =>
  state.articles.articles.filter(article => article.category === category)
export const selectArticleById = (id) => (state) =>
  state.articles.articles.find(article => article._id === id) || state.articles.currentArticle

export default articlesSlice.reducer
