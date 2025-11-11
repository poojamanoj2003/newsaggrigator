import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { updateProfile, changePassword } from '../store/slices/authSlice'
import { selectUser, selectIsLoading } from '../store/slices/authSlice'
import { 
  User, 
  Mail, 
  Calendar, 
  Award, 
  Eye, 
  MessageSquare, 
  ThumbsUp, 
  ThumbsDown,
  Settings,
  Shield,
  Bookmark,
  History,
  Edit3,
  Save,
  X,
  Loader2,
  CheckCircle,
  AlertTriangle,
  Star,
  TrendingUp,
  Activity
} from 'lucide-react'
import toast from 'react-hot-toast'

const Profile = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector(selectUser)
  const loading = useSelector(selectIsLoading)

  const [activeTab, setActiveTab] = useState('overview')
  const [isEditing, setIsEditing] = useState(false)
  const [showPasswordForm, setShowPasswordForm] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    setValue,
    watch
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      username: user?.username || '',
      email: user?.email || '',
      bio: user?.bio || '',
      location: user?.location || '',
      website: user?.website || ''
    }
  })

  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    formState: { errors: passwordErrors, isValid: passwordValid },
    reset: resetPasswordForm,
    watch: watchPassword
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    }
  })

  const watchedPassword = watchPassword('newPassword')

  useEffect(() => {
    if (user) {
      setValue('username', user.username || '')
      setValue('email', user.email || '')
      setValue('bio', user.bio || '')
      setValue('location', user.location || '')
      setValue('website', user.website || '')
    }
  }, [user, setValue])

  const handleProfileUpdate = async (data) => {
    try {
      await dispatch(updateProfile(data)).unwrap()
      toast.success('Profile updated successfully!')
      setIsEditing(false)
    } catch (error) {
      toast.error(error.message || 'Failed to update profile')
    }
  }

  const handlePasswordChange = async (data) => {
    if (data.newPassword !== data.confirmPassword) {
      toast.error('New passwords do not match')
      return
    }

    try {
      await dispatch(changePassword({
        currentPassword: data.currentPassword,
        newPassword: data.newPassword
      })).unwrap()
      
      toast.success('Password changed successfully!')
      setShowPasswordForm(false)
      resetPasswordForm()
    } catch (error) {
      toast.error(error.message || 'Failed to change password')
    }
  }

  const getReputationLevel = (reputation) => {
    if (reputation >= 1000) return { level: 'Expert', color: 'text-purple-600', icon: Star }
    if (reputation >= 500) return { level: 'Veteran', color: 'text-blue-600', icon: TrendingUp }
    if (reputation >= 100) return { level: 'Contributor', color: 'text-green-600', icon: CheckCircle }
    if (reputation >= 50) return { level: 'Member', color: 'text-yellow-600', icon: Activity }
    return { level: 'Newcomer', color: 'text-gray-600', icon: User }
  }

  const getReputationColor = (reputation) => {
    if (reputation >= 1000) return 'bg-purple-100 text-purple-800'
    if (reputation >= 500) return 'bg-blue-100 text-blue-800'
    if (reputation >= 100) return 'bg-green-100 text-green-800'
    if (reputation >= 50) return 'bg-yellow-100 text-yellow-800'
    return 'bg-gray-100 text-gray-800'
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'activity', label: 'Activity', icon: Activity },
    { id: 'contributions', label: 'Contributions', icon: MessageSquare },
    { id: 'settings', label: 'Settings', icon: Settings }
  ]

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <User className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Authentication Required</h1>
          <p className="text-gray-600 mb-6">You must be logged in to view your profile.</p>
          <button
            onClick={() => navigate('/login')}
            className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Go to Login
          </button>
        </div>
      </div>
    )
  }

  const reputationInfo = getReputationLevel(user.reputation || 0)
  const ReputationIcon = reputationInfo.icon

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                {user.username?.charAt(0).toUpperCase()}
              </div>
              {user.verified && (
                <div className="absolute -bottom-1 -right-1 bg-blue-600 rounded-full p-1">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
              )}
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <h1 className="text-2xl font-bold text-gray-900">{user.username}</h1>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getReputationColor(user.reputation || 0)}`}>
                  <ReputationIcon className="w-3 h-3 mr-1" />
                  {reputationInfo.level}
                </span>
              </div>
              
              <p className="text-gray-600 mb-3">
                Member since {new Date(user.createdAt).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long' 
                })}
              </p>
              
              {user.bio && (
                <p className="text-gray-700">{user.bio}</p>
              )}
            </div>

            {/* Quick Stats */}
            <div className="flex space-x-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{user.reputation || 0}</div>
                <div className="text-sm text-gray-600">Reputation</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{user.articles?.length || 0}</div>
                <div className="text-sm text-gray-600">Articles</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{user.annotations?.length || 0}</div>
                <div className="text-sm text-gray-600">Checks</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => {
                const TabIcon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <TabIcon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Reputation Breakdown */}
                <div className="lg:col-span-2">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Reputation Breakdown</h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Article submissions</span>
                        <span className="text-sm font-medium text-gray-900">+{user.articles?.length * 10 || 0}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Fact-check annotations</span>
                        <span className="text-sm font-medium text-gray-900">+{user.annotations?.length * 5 || 0}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Upvotes received</span>
                        <span className="text-sm font-medium text-gray-900">+{user.upvotes || 0}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Downvotes received</span>
                        <span className="text-sm font-medium text-gray-900">-{user.downvotes || 0}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 text-sm">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-600">Submitted article "AI Breakthrough"</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-600">Added fact-check annotation</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-gray-600">Received 5 upvotes</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Activity Tab */}
            {activeTab === 'activity' && (
              <div className="space-y-6">
                <h3 className="text-lg font-medium text-gray-900">Activity Timeline</h3>
                <div className="space-y-4">
                  {/* Placeholder for activity items */}
                  <div className="text-center py-8 text-gray-500">
                    <Activity className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p>Activity timeline will be displayed here</p>
                  </div>
                </div>
              </div>
            )}

            {/* Contributions Tab */}
            {activeTab === 'contributions' && (
              <div className="space-y-6">
                <h3 className="text-lg font-medium text-gray-900">Your Contributions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Articles */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Articles Submitted
                    </h4>
                    <div className="text-2xl font-bold text-blue-600">{user.articles?.length || 0}</div>
                    <p className="text-sm text-gray-600">Total articles submitted</p>
                  </div>

                  {/* Annotations */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Fact-Checks
                    </h4>
                    <div className="text-2xl font-bold text-green-600">{user.annotations?.length || 0}</div>
                    <p className="text-sm text-gray-600">Total annotations added</p>
                  </div>
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <h3 className="text-lg font-medium text-gray-900">Profile Settings</h3>
                
                {/* Profile Form */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-medium text-gray-900">Basic Information</h4>
                    {!isEditing ? (
                      <button
                        onClick={() => setIsEditing(true)}
                        className="flex items-center space-x-2 px-3 py-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-md transition-colors"
                      >
                        <Edit3 className="w-4 h-4" />
                        <span>Edit</span>
                      </button>
                    ) : (
                      <div className="flex space-x-2">
                        <button
                          onClick={() => setIsEditing(false)}
                          className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-700 hover:bg-gray-50 rounded-md transition-colors"
                        >
                          <X className="w-4 h-4" />
                          <span>Cancel</span>
                        </button>
                        <button
                          onClick={handleSubmit(handleProfileUpdate)}
                          disabled={!isValid || loading}
                          className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 transition-colors"
                        >
                          {loading ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Save className="w-4 h-4" />
                          )}
                          <span>Save</span>
                        </button>
                      </div>
                    )}
                  </div>

                  <form className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Username
                        </label>
                        <input
                          type="text"
                          disabled={!isEditing}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                          {...register('username', {
                            required: 'Username is required',
                            minLength: {
                              value: 3,
                              message: 'Username must be at least 3 characters'
                            }
                          })}
                        />
                        {errors.username && (
                          <p className="text-sm text-red-600 mt-1">{errors.username.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Email
                        </label>
                        <input
                          type="email"
                          disabled={!isEditing}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                          {...register('email', {
                            required: 'Email is required',
                            pattern: {
                              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                              message: 'Invalid email address'
                            }
                          })}
                        />
                        {errors.email && (
                          <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Bio
                      </label>
                      <textarea
                        rows={3}
                        disabled={!isEditing}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                        placeholder="Tell us about yourself..."
                        {...register('bio')}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Location
                        </label>
                        <input
                          type="text"
                          disabled={!isEditing}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                          placeholder="City, Country"
                          {...register('location')}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Website
                        </label>
                        <input
                          type="url"
                          disabled={!isEditing}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                          placeholder="https://example.com"
                          {...register('website')}
                        />
                      </div>
                    </div>
                  </form>
                </div>

                {/* Password Change */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-medium text-gray-900">Security</h4>
                    {!showPasswordForm ? (
                      <button
                        onClick={() => setShowPasswordForm(true)}
                        className="flex items-center space-x-2 px-3 py-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-md transition-colors"
                      >
                        <Shield className="w-4 h-4" />
                        <span>Change Password</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setShowPasswordForm(false)
                          resetPasswordForm()
                        }}
                        className="text-gray-600 hover:text-gray-700"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    )}
                  </div>

                  {showPasswordForm && (
                    <form onSubmit={handlePasswordSubmit(handlePasswordChange)} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Current Password
                        </label>
                        <input
                          type="password"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          {...registerPassword('currentPassword', {
                            required: 'Current password is required'
                          })}
                        />
                        {passwordErrors.currentPassword && (
                          <p className="text-sm text-red-600 mt-1">{passwordErrors.currentPassword.message}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            New Password
                          </label>
                          <input
                            type="password"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            {...registerPassword('newPassword', {
                              required: 'New password is required',
                              minLength: {
                                value: 8,
                                message: 'Password must be at least 8 characters'
                              }
                            })}
                          />
                          {passwordErrors.newPassword && (
                            <p className="text-sm text-red-600 mt-1">{passwordErrors.newPassword.message}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Confirm New Password
                          </label>
                          <input
                            type="password"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            {...registerPassword('confirmPassword', {
                              required: 'Please confirm your new password',
                              validate: value => value === watchedPassword || 'Passwords do not match'
                            })}
                          />
                          {passwordErrors.confirmPassword && (
                            <p className="text-sm text-red-600 mt-1">{passwordErrors.confirmPassword.message}</p>
                          )}
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <button
                          type="submit"
                          disabled={!passwordValid || loading}
                          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 transition-colors"
                        >
                          {loading ? 'Changing...' : 'Change Password'}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
