import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { authAPI } from '../../api/authAPI'

// Async thunks
export const login = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await authAPI.login(credentials)
      // Backend shape: { success, message, data: { user, token } }
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Login failed')
    }
  }
)

export const register = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await authAPI.register(userData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Registration failed')
    }
  }
)

export const logout = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await authAPI.logout()
      return null
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Logout failed')
    }
  }
)

export const getCurrentUser = createAsyncThunk(
  'auth/getCurrentUser',
  async (_, { rejectWithValue }) => {
    try {
      const response = await authAPI.getCurrentUser()
      return response.data
    } catch (error) {

      return rejectWithValue(error.response?.data?.message || 'Failed to get user')
    }
  }
)

export const updateProfile = createAsyncThunk(
  'auth/updateProfile',
  async (profileData, { rejectWithValue }) => {
    try {
      const response = await authAPI.updateProfile(profileData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Profile update failed')
    }
  }
)

export const changePassword = createAsyncThunk(
  'auth/changePassword',
  async (passwordData, { rejectWithValue }) => {
    try {
      const response = await authAPI.changePassword(passwordData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Password change failed')
    }
  }
)

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false, // Will be set based on token presence
  isLoading: false,
  error: null,
  isProfileUpdated: false,
  isPasswordChanged: false,
}

// Helper function to derive isAuthenticated from token
const deriveIsAuthenticated = (token) => {
  return !!token
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    clearProfileUpdate: (state) => {
      state.isProfileUpdated = false
    },
    clearPasswordChange: (state) => {
      state.isPasswordChanged = false
    },
    setToken: (state, action) => {
      state.token = action.payload
      state.isAuthenticated = deriveIsAuthenticated(action.payload)
    },
    clearAuth: (state) => {
      state.user = null
      state.token = null
      state.isAuthenticated = false
      state.error = null
    },
    updateUserReputation: (state, action) => {
      if (state.user) {
        state.user.reputation = action.payload
      }
    },
    updateUserStats: (state, action) => {
      if (state.user) {
        state.user.statistics = { ...state.user.statistics, ...action.payload }
      }
    },
    // Add a reducer to handle rehydration and set isAuthenticated
    rehydrateAuth: (state, action) => {
      if (action.payload) {
        state.token = action.payload.token
        state.user = action.payload.user
        state.isAuthenticated = deriveIsAuthenticated(action.payload.token)
      }
    },
    // Handle Redux Persist rehydration
          setRehydrated: (state, action) => {
        if (action.payload) {
          state.token = action.payload.token
          state.user = action.payload.user
          state.isAuthenticated = deriveIsAuthenticated(action.payload.token)
        }
      },
  },
  extraReducers: (builder) => {
    // Login
    builder
      .addCase(login.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false
        state.user = action.payload?.data?.user || action.payload?.user || null
        state.token = action.payload?.data?.token || action.payload?.token || null
        state.isAuthenticated = deriveIsAuthenticated(action.payload?.data?.token || action.payload?.token)
        state.error = null
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
        state.isAuthenticated = false
        state.user = null
        state.token = null
      })

    // Register
    builder
      .addCase(register.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(register.fulfilled, (state, action) => {
        state.isLoading = false
        state.user = action.payload?.data?.user || action.payload?.user || null
        state.token = action.payload?.data?.token || action.payload?.token || null
        state.isAuthenticated = deriveIsAuthenticated(action.payload?.data?.token || action.payload?.token)
        state.error = null
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
        state.isAuthenticated = false
        state.user = null
        state.token = null
      })

    // Logout
    builder
      .addCase(logout.pending, (state) => {
        state.isLoading = true
      })
      .addCase(logout.fulfilled, (state) => {
        state.isLoading = false
        state.isAuthenticated = false
        state.user = null
        state.token = null
        state.error = null
      })
      .addCase(logout.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })

    // Get current user
    builder
      .addCase(getCurrentUser.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(getCurrentUser.fulfilled, (state, action) => {
        state.isLoading = false
        state.isAuthenticated = deriveIsAuthenticated(state.token)
        state.user = action.payload?.data?.user || action.payload?.user || null
        // Don't overwrite the token if it already exists
        if (!state.token) {
          state.token = action.payload?.data?.token || action.payload?.token || null
          state.isAuthenticated = deriveIsAuthenticated(action.payload?.data?.token || action.payload?.token)
        }
        state.error = null
      })
      .addCase(getCurrentUser.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
        // Only clear auth if we have no token
        if (!state.token) {
          state.isAuthenticated = false
          state.user = null
        }
      })

    // Profile update
    builder
      .addCase(updateProfile.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.isLoading = false
        state.user = action.payload?.data?.user || action.payload?.user || state.user
        state.isProfileUpdated = true
        state.error = null
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })

    // Password change
    builder
      .addCase(changePassword.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(changePassword.fulfilled, (state) => {
        state.isLoading = false
        state.isPasswordChanged = true
        state.error = null
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      
      // Handle Redux Persist rehydration
      .addCase('persist/REHYDRATE', (state, action) => {
        if (action.payload?.auth) {
          const { token, user } = action.payload.auth
          state.token = token
          state.user = user
          state.isAuthenticated = deriveIsAuthenticated(token)
        }
      })
  },
})

export const {
  clearError,
  clearProfileUpdate,
  clearPasswordChange,
  setToken,
  clearAuth,
  updateUserReputation,
  updateUserStats,
  rehydrateAuth,
  setRehydrated,
} = authSlice.actions

// Selectors
export const selectUser = (state) => state.auth.user
export const selectToken = (state) => state.auth.token
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated
export const selectIsLoading = (state) => state.auth.isLoading
export const selectError = (state) => state.auth.error
export const selectIsProfileUpdated = (state) => state.auth.isProfileUpdated
export const selectIsPasswordChanged = (state) => state.auth.isPasswordChanged
export const selectUserRole = (state) => state.auth.user?.role
export const selectIsAdmin = (state) => state.auth.user?.role === 'admin'
export const selectIsModerator = (state) => 
  state.auth.user?.role === 'moderator' || state.auth.user?.role === 'admin'
export const selectUserReputation = (state) => state.auth.user?.reputation
export const selectUserStats = (state) => state.auth.user?.statistics

export default authSlice.reducer
