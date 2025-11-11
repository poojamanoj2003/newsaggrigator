import React, { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { persistor } from './store/store'
import { getCurrentUser } from './store/slices/authSlice'
import { selectIsAuthenticated, selectIsLoading, selectToken, selectUser } from './store/slices/authSlice'

// Layout Components
import Layout from './components/Layout/Layout'
import ProtectedRoute from './components/Auth/ProtectedRoute'
import RoleBasedRoute from './components/Auth/RoleBasedRoute'

// Pages
import Home from './pages/Home'
import NewsFeed from './pages/NewsFeed'
import ArticleDetail from './pages/ArticleDetail'
import SubmitArticle from './pages/SubmitArticle'
import Profile from './pages/Profile'
import Sources from './pages/Sources'
import Notifications from './pages/Notifications'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import AdminPanel from './pages/Admin/AdminPanel'

// Socket connection
import { initializeSocket } from './utils/socket'

function App() {
  const dispatch = useDispatch()
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const isLoading = useSelector(selectIsLoading)
  const token = useSelector(selectToken)
  const user = useSelector(selectUser)

  useEffect(() => {
    // Initialize socket only when both token and user are present
    if (isAuthenticated && token && user) {
      initializeSocket()
    }
  }, [isAuthenticated, token, user])

  useEffect(() => {
    // Check if we have a token but no user data - this means we need to fetch user data
    if (token && !user && !isLoading) {
      console.log('🎬 [APP] useEffect: Dispatching getCurrentUser...')
      console.log('🎬 [APP] useEffect: token:', token)
      console.log('🎬 [APP] useEffect: user:', user)
      console.log('🎬 [APP] useEffect: isLoading:', isLoading)
      dispatch(getCurrentUser())
    }
  }, [dispatch, token, user, isLoading])

  // Debug effect to log state changes
  useEffect(() => {
    console.log('🎬 [APP] State changed:', {
      isAuthenticated,
      isLoading,
      hasToken: !!token,
      hasUser: !!user
    })
  }, [isAuthenticated, isLoading, token, user])

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50">
        <div className="text-center">
          <div className="spinner w-12 h-12 mx-auto mb-4"></div>
          <p className="text-neutral-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <PersistGate loading={null} persistor={persistor}>
      <div className="App">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="news" element={<NewsFeed />} />
            <Route path="articles/:id" element={<ArticleDetail />} />
            <Route path="sources" element={<Sources />} />
            <Route path="login" element={
              isAuthenticated ? <Navigate to="/" replace /> : <Login />
            } />
            <Route path="register" element={
              isAuthenticated ? <Navigate to="/" replace /> : <Register />
            } />
            
            {/* Protected routes */}
            <Route path="submit" element={
              <ProtectedRoute>
                <SubmitArticle />
              </ProtectedRoute>
            } />
            <Route path="profile" element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } />
            <Route path="notifications" element={
              <ProtectedRoute>
                <Notifications />
              </ProtectedRoute>
            } />
            
            {/* Admin routes */}
            <Route path="admin" element={
              <RoleBasedRoute allowedRoles={['admin']}>
                <AdminPanel />
              </RoleBasedRoute>
            } />
          </Route>

          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </PersistGate>
  )
}

export default App
