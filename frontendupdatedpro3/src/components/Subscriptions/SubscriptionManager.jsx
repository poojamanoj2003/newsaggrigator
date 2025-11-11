import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { 
  createSubscription, 
  updateSubscription, 
  deleteSubscription,
  selectUserSubscriptions,
  selectSubscriptionStats
} from '../../store/slices/subscriptionsSlice'
import { 
  Bell, 
  BellOff, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  X,
  Search,
  Filter,
  Clock,
  TrendingUp,
  AlertCircle
} from 'lucide-react'

const SubscriptionManager = ({ className = '' }) => {
  const dispatch = useDispatch()
  const user = useSelector(state => state.auth.user)
  const subscriptions = useSelector(selectUserSubscriptions)
  const stats = useSelector(selectSubscriptionStats)
  const isLoading = useSelector(state => state.subscriptions.isLoading)
  
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  
  const [formData, setFormData] = useState({
    type: 'category', // 'category', 'keyword', 'source'
    value: '',
    notificationPreferences: {
      newArticles: true,
      factChecks: true,
      trending: false,
      urgent: true
    },
    frequency: 'immediate', // 'immediate', 'daily', 'weekly'
    isActive: true
  })

  const [errors, setErrors] = useState({})

  // Available categories
  const categories = [
    'politics', 'technology', 'science', 'health', 'business',
    'entertainment', 'sports', 'world', 'environment', 'education'
  ]

  // Available notification frequencies
  const frequencies = [
    { value: 'immediate', label: 'Immediate', icon: Bell },
    { value: 'daily', label: 'Daily Digest', icon: Clock },
    { value: 'weekly', label: 'Weekly Summary', icon: TrendingUp }
  ]

  // Filter subscriptions
  const filteredSubscriptions = subscriptions?.filter(sub => {
    const matchesSearch = sub.value.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         sub.type.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterType === 'all' || sub.type === filterType
    return matchesSearch && matchesFilter
  }) || []

  // Form validation
  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.value.trim()) {
      newErrors.value = 'Subscription value is required'
    }
    
    if (formData.type === 'category' && !categories.includes(formData.value)) {
      newErrors.value = 'Please select a valid category'
    }
    
    if (formData.type === 'keyword' && formData.value.length < 2) {
      newErrors.value = 'Keyword must be at least 2 characters'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    try {
      if (editingId) {
        await dispatch(updateSubscription({
          id: editingId,
          ...formData
        })).unwrap()
        setEditingId(null)
      } else {
        await dispatch(createSubscription(formData)).unwrap()
      }
      
      setShowAddForm(false)
      resetForm()
    } catch (error) {
      console.error('Subscription operation failed:', error)
    }
  }

  // Handle subscription deletion
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this subscription?')) {
      try {
        await dispatch(deleteSubscription(id)).unwrap()
      } catch (error) {
        console.error('Failed to delete subscription:', error)
      }
    }
  }

  // Handle subscription toggle
  const handleToggle = async (subscription) => {
    try {
      await dispatch(updateSubscription({
        id: subscription._id,
        ...subscription,
        isActive: !subscription.isActive
      })).unwrap()
    } catch (error) {
      console.error('Failed to toggle subscription:', error)
    }
  }

  // Reset form
  const resetForm = () => {
    setFormData({
      type: 'category',
      value: '',
      notificationPreferences: {
        newArticles: true,
        factChecks: true,
        trending: false,
        urgent: true
      },
      frequency: 'immediate',
      isActive: true
    })
    setErrors({})
  }

  // Start editing
  const startEditing = (subscription) => {
    setFormData({
      type: subscription.type,
      value: subscription.value,
      notificationPreferences: subscription.notificationPreferences,
      frequency: subscription.frequency,
      isActive: subscription.isActive
    })
    setEditingId(subscription._id)
    setShowAddForm(true)
  }

  // Cancel editing
  const cancelEditing = () => {
    setEditingId(null)
    setShowAddForm(false)
    resetForm()
  }

  if (!user) {
    return (
      <div className={`bg-yellow-50 border border-yellow-200 rounded-lg p-4 ${className}`}>
        <div className="flex items-center space-x-2 text-yellow-800">
          <AlertCircle className="w-5 h-5" />
          <span>Please log in to manage your subscriptions.</span>
        </div>
      </div>
    )
  }

  return (
    <div className={`bg-white border border-neutral-200 rounded-lg shadow-sm ${className}`}>
      {/* Header */}
      <div className="px-6 py-4 border-b border-neutral-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-neutral-900">Subscription Manager</h3>
            <p className="text-sm text-neutral-600">
              Manage your news subscriptions and notification preferences
            </p>
          </div>
          
          {!showAddForm && (
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Subscription</span>
            </button>
          )}
        </div>
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <div className="px-6 py-4 border-b border-neutral-200 bg-neutral-50">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Subscription Type */}
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Subscription Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value, value: '' }))}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="category">Category</option>
                  <option value="keyword">Keyword</option>
                  <option value="source">Source</option>
                </select>
              </div>

              {/* Subscription Value */}
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  {formData.type === 'category' ? 'Category' : 
                   formData.type === 'keyword' ? 'Keyword' : 'Source'}
                </label>
                {formData.type === 'category' ? (
                  <select
                    value={formData.value}
                    onChange={(e) => setFormData(prev => ({ ...prev, value: e.target.value }))}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">Select a category</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>
                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    value={formData.value}
                    onChange={(e) => setFormData(prev => ({ ...prev, value: e.target.value }))}
                    placeholder={formData.type === 'keyword' ? 'Enter keyword...' : 'Enter source name...'}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                )}
                {errors.value && (
                  <p className="text-red-600 text-sm mt-1">{errors.value}</p>
                )}
              </div>
            </div>

            {/* Notification Preferences */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Notification Preferences
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {Object.entries(formData.notificationPreferences).map(([key, value]) => (
                  <label key={key} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={value}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        notificationPreferences: {
                          ...prev.notificationPreferences,
                          [key]: e.target.checked
                        }
                      }))}
                      className="rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
                    />
                    <span className="text-sm text-neutral-700">
                      {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Frequency */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Notification Frequency
              </label>
              <div className="flex space-x-3">
                {frequencies.map(({ value, label, icon: Icon }) => (
                  <label key={value} className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="frequency"
                      value={value}
                      checked={formData.frequency === value}
                      onChange={(e) => setFormData(prev => ({ ...prev, frequency: e.target.value }))}
                      className="text-primary-600 focus:ring-primary-500"
                    />
                    <Icon className="w-4 h-4 text-neutral-500" />
                    <span className="text-sm text-neutral-700">{label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={cancelEditing}
                className="px-4 py-2 text-neutral-700 bg-neutral-100 hover:bg-neutral-200 rounded-md transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:opacity-50 transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>{editingId ? 'Update' : 'Create'} Subscription</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search and Filter */}
      <div className="px-6 py-4 border-b border-neutral-200">
        <div className="flex flex-col md:flex-row md:items-center space-y-3 md:space-y-0 md:space-x-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search subscriptions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          {/* Filter */}
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-neutral-400" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Types</option>
              <option value="category">Categories</option>
              <option value="keyword">Keywords</option>
              <option value="source">Sources</option>
            </select>
          </div>
        </div>
      </div>

      {/* Subscriptions List */}
      <div className="px-6 py-4">
        {filteredSubscriptions.length === 0 ? (
          <div className="text-center py-8 text-neutral-500">
            <BellOff className="w-12 h-12 mx-auto mb-3 text-neutral-300" />
            <p>No subscriptions found</p>
            {!showAddForm && (
              <button
                onClick={() => setShowAddForm(true)}
                className="mt-3 text-primary-600 hover:text-primary-700 font-medium"
              >
                Create your first subscription
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredSubscriptions.map((subscription) => (
              <div
                key={subscription._id}
                className={`p-4 border rounded-lg transition-colors ${
                  subscription.isActive 
                    ? 'border-green-200 bg-green-50' 
                    : 'border-neutral-200 bg-neutral-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        subscription.type === 'category' ? 'bg-blue-100 text-blue-800' :
                        subscription.type === 'keyword' ? 'bg-purple-100 text-purple-800' :
                        'bg-orange-100 text-orange-800'
                      }`}>
                        {subscription.type}
                      </span>
                      <span className="font-medium text-neutral-900">
                        {subscription.value}
                      </span>
                      {!subscription.isActive && (
                        <span className="text-xs text-neutral-500">(Inactive)</span>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-neutral-600">
                      <span>Frequency: {subscription.frequency}</span>
                      <span>•</span>
                      <span>
                        {Object.values(subscription.notificationPreferences).filter(Boolean).length} 
                        notification types
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {/* Toggle Active/Inactive */}
                    <button
                      onClick={() => handleToggle(subscription)}
                      className={`p-2 rounded-full transition-colors ${
                        subscription.isActive
                          ? 'text-green-600 hover:bg-green-100'
                          : 'text-neutral-400 hover:bg-neutral-100'
                      }`}
                      title={subscription.isActive ? 'Deactivate' : 'Activate'}
                    >
                      {subscription.isActive ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
                    </button>
                    
                    {/* Edit */}
                    <button
                      onClick={() => startEditing(subscription)}
                      className="p-2 text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 rounded-full transition-colors"
                      title="Edit"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    
                    {/* Delete */}
                    <button
                      onClick={() => handleDelete(subscription._id)}
                      className="p-2 text-red-400 hover:text-red-600 hover:bg-red-100 rounded-full transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Statistics */}
      {stats && (
        <div className="px-6 py-4 border-t border-neutral-200 bg-neutral-50">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-neutral-900">{stats.total}</div>
              <div className="text-sm text-neutral-600">Total Subscriptions</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">{stats.active}</div>
              <div className="text-sm text-neutral-600">Active</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">{stats.categories}</div>
              <div className="text-sm text-neutral-600">Categories</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">{stats.keywords}</div>
              <div className="text-sm text-neutral-600">Keywords</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SubscriptionManager
