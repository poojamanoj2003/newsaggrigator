import { configureStore, combineReducers, createSlice } from '@reduxjs/toolkit'
import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'

// Import slices
import authReducer from './slices/authSlice'
import articlesReducer from './slices/articlesSlice'
import sourcesReducer from './slices/sourcesSlice'
import votesReducer from './slices/votesSlice'
import notificationsReducer from './slices/notificationsSlice'
import subscriptionsReducer from './slices/subscriptionsSlice'
import annotationsReducer from './slices/annotationsSlice'

// Persist configuration for auth slice
const authPersistConfig = {
  key: 'auth',
  storage,
  whitelist: ['user', 'token', 'isAuthenticated'], // Persist token, user, and isAuthenticated
}

// Persist configuration for user preferences
const userPrefsPersistConfig = {
  key: 'userPrefs',
  storage,
  whitelist: ['theme', 'language', 'notifications'],
}

// Root reducer
const userPrefsInitialState = {
  theme: 'light',
  language: 'en',
  notifications: true,
}

const userPrefsSlice = createSlice({
  name: 'userPrefs',
  initialState: userPrefsInitialState,
  reducers: {
    setTheme: (state, action) => {
      state.theme = action.payload
    },
    setLanguage: (state, action) => {
      state.language = action.payload
    },
    setNotifications: (state, action) => {
      state.notifications = action.payload
    },
  },
})

const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, authReducer),
  articles: articlesReducer,
  sources: sourcesReducer,
  votes: votesReducer,
  notifications: notificationsReducer,
  subscriptions: subscriptionsReducer,
  annotations: annotationsReducer,
  userPrefs: persistReducer(userPrefsPersistConfig, userPrefsSlice.reducer),
})

// Store configuration
const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
        ignoredPaths: ['auth.token'], // Ignore token serialization warnings
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
})



// Create persistor
const persistor = persistStore(store)

export { store, persistor }
export default store
