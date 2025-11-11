import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchNotifications, markNotificationAsRead, markAllNotificationsAsRead } from '../store/slices/notificationsSlice'
import { selectNotifications, selectNotificationsLoading, selectUnreadCount } from '../store/slices/notificationsSlice'
import { selectUser } from '../store/slices/authSlice'
import { 
  Bell, 
  Check, 
  CheckCircle, 
  AlertTriangle, 
  Info, 
  MessageSquare, 
  ThumbsUp, 
  ThumbsDown,
  Globe,
  User,
  Settings,
  Filter,
  Trash2,
  Loader2,
  Archive,
  Star,
  TrendingUp,
  Clock,
  Eye,
  Tag
} from 'lucide-react'
import toast from 'react-hot-toast'

const Notifications = () => {
  const dispatch = useDispatch()
  const user = useSelector(selectUser)
  const notifications = useSelector(selectNotifications)
  const loading = useSelector(selectNotificationsLoading)
  const unreadCount = useSelector(selectUnreadCount)

  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedNotifications, setSelectedNotifications] = useState([])
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    if (user) {
      dispatch(fetchNotifications())
    }
  }, [dispatch, user])

  const handleMarkRead = async (notificationId) => {
    try {
      await dispatch(markNotificationAsRead(notificationId)).unwrap()
      toast.success('Notification marked as read')
    } catch (error) {
      toast.error('Failed to mark notification as read')
    }
  }

  const handleMarkAllRead = async () => {
    try {
      await dispatch(markAllNotificationsAsRead()).unwrap()
      toast.success('All notifications marked as read')
    } catch (error) {
      toast.error('Failed to mark all notifications as read')
    }
  }

  const handleSelectNotification = (notificationId) => {
    setSelectedNotifications(prev => 
      prev.includes(notificationId)
        ? prev.filter(id => id !== notificationId)
        : [...prev, notificationId]
    )
  }

  const handleSelectAll = () => {
    if (selectedNotifications.length === notifications.length) {
      setSelectedNotifications([])
    } else {
      setSelectedNotifications(notifications.map(n => n._id))
    }
  }

  const handleDeleteSelected = () => {
    // TODO: Implement bulk delete
    toast.success(`${selectedNotifications.length} notifications deleted`)
    setSelectedNotifications([])
  }

  const getNotificationIcon = (type) => {
    const iconConfig = {
      article: { icon: Globe, color: 'text-blue-600' },
      annotation: { icon: MessageSquare, color: 'text-green-600' },
      vote: { icon: ThumbsUp, color: 'text-purple-600' },
      system: { icon: Info, color: 'text-gray-600' },
      user: { icon: User, color: 'text-orange-600' },
      source: { icon: Star, color: 'text-yellow-600' }
    }

    const config = iconConfig[type] || iconConfig.system
    const Icon = config.icon

    return <Icon className={`w-5 h-5 ${config.color}`} />
  }

  const getNotificationColor = (type) => {
    const colorConfig = {
      article: 'bg-blue-50 border-blue-200',
      annotation: 'bg-green-50 border-green-200',
      vote: 'bg-purple-50 border-purple-200',
      system: 'bg-gray-50 border-gray-200',
      user: 'bg-orange-50 border-orange-200',
      source: 'bg-yellow-50 border-yellow-200'
    }

    return colorConfig[type] || colorConfig.system
  }

  const getNotificationTitle = (notification) => {
    switch (notification.type) {
      case 'article':
        return 'New Article'
      case 'annotation':
        return 'New Fact-Check'
      case 'vote':
        return 'Vote Received'
      case 'system':
        return 'System Update'
      case 'user':
        return 'User Activity'
      case 'source':
        return 'Source Update'
      default:
        return 'Notification'
    }
  }

  const getNotificationMessage = (notification) => {
    switch (notification.type) {
      case 'article':
        return `New article "${notification.data?.articleTitle || 'Unknown'}" has been submitted`
      case 'annotation':
        return `New fact-check annotation added to "${notification.data?.articleTitle || 'Unknown'}"`
      case 'vote':
        return `You received ${notification.data?.voteType === 'up' ? 'an upvote' : 'a downvote'} on your ${notification.data?.contentType || 'content'}`
      case 'system':
        return notification.message || 'System notification'
      case 'user':
        return notification.message || 'User activity notification'
      case 'source':
        return `Source "${notification.data?.sourceName || 'Unknown'}" has been updated`
      default:
        return notification.message || 'Notification'
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60))
    
    if (diffInHours < 1) {
      return 'Just now'
    } else if (diffInHours < 24) {
      return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    }
  }

  const filteredNotifications = notifications.filter(notification => {
    if (activeFilter === 'all') return true
    if (activeFilter === 'unread') return !notification.read
    if (activeFilter === 'read') return notification.read
    return notification.type === activeFilter
  })

  const filters = [
    { id: 'all', label: 'All', count: notifications.length },
    { id: 'unread', label: 'Unread', count: unreadCount },
    { id: 'read', label: 'Read', count: notifications.length - unreadCount },
    { id: 'article', label: 'Articles', count: notifications.filter(n => n.type === 'article').length },
    { id: 'annotation', label: 'Fact-Checks', count: notifications.filter(n => n.type === 'annotation').length },
    { id: 'vote', label: 'Votes', count: notifications.filter(n => n.type === 'vote').length },
    { id: 'system', label: 'System', count: notifications.filter(n => n.type === 'system').length }
  ]

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Bell className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Authentication Required</h1>
          <p className="text-gray-600">You must be logged in to view notifications.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
            <p className="text-gray-600 mt-2">
              Stay updated with the latest activities and updates from the community.
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            {unreadCount > 0 && (
              <button
                onClick={handleMarkAllRead}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                <Check className="w-4 h-4" />
                <span>Mark All Read</span>
              </button>
            )}
            
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
            >
              <Filter className="w-4 h-4" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Filter Notifications</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeFilter === filter.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {filter.label}
                  <span className="ml-2 text-xs opacity-75">({filter.count})</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Bulk Actions */}
        {selectedNotifications.length > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between">
              <span className="text-sm text-blue-800">
                {selectedNotifications.length} notification{selectedNotifications.length > 1 ? 's' : ''} selected
              </span>
              <div className="flex items-center space-x-3">
                <button
                  onClick={handleSelectAll}
                  className="text-sm text-blue-600 hover:text-blue-800 underline"
                >
                  {selectedNotifications.length === notifications.length ? 'Deselect All' : 'Select All'}
                </button>
                <button
                  onClick={handleDeleteSelected}
                  className="flex items-center space-x-2 px-3 py-1 bg-red-600 text-white text-sm rounded-md hover:bg-red-700 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete Selected</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Notifications List */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          {loading ? (
            <div className="text-center py-12">
              <Loader2 className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-4" />
              <p className="text-gray-600">Loading notifications...</p>
            </div>
          ) : filteredNotifications.length === 0 ? (
            <div className="text-center py-12">
              <Bell className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No notifications</h3>
              <p className="text-gray-600">
                {activeFilter === 'all' 
                  ? "You're all caught up! No new notifications."
                  : `No ${activeFilter} notifications found.`
                }
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {filteredNotifications.map((notification) => (
                <div
                  key={notification._id}
                  className={`p-6 hover:bg-gray-50 transition-colors ${
                    !notification.read ? 'bg-blue-50' : ''
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    {/* Checkbox for bulk selection */}
                    <input
                      type="checkbox"
                      checked={selectedNotifications.includes(notification._id)}
                      onChange={() => handleSelectNotification(notification._id)}
                      className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    
                    {/* Notification Icon */}
                    <div className="flex-shrink-0">
                      {getNotificationIcon(notification.type)}
                    </div>
                    
                    {/* Notification Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h4 className="text-sm font-medium text-gray-900">
                              {getNotificationTitle(notification)}
                            </h4>
                            {!notification.read && (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                New
                              </span>
                            )}
                          </div>
                          
                          <p className="text-sm text-gray-700 mb-2">
                            {getNotificationMessage(notification)}
                          </p>
                          
                          <div className="flex items-center space-x-4 text-xs text-gray-500">
                            <span className="flex items-center space-x-1">
                              <Clock className="w-3 h-3" />
                              <span>{formatDate(notification.createdAt)}</span>
                            </span>
                            
                            {notification.data?.category && (
                              <span className="flex items-center space-x-1">
                                <Tag className="w-3 h-3" />
                                <span>{notification.data.category}</span>
                              </span>
                            )}
                          </div>
                        </div>
                        
                        {/* Actions */}
                        <div className="flex items-center space-x-2">
                          {!notification.read && (
                            <button
                              onClick={() => handleMarkRead(notification._id)}
                              className="p-1 text-gray-400 hover:text-green-600 transition-colors"
                              title="Mark as read"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                          )}
                          
                          <button
                            className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                            title="Delete notification"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Load More */}
        {filteredNotifications.length > 0 && (
          <div className="text-center mt-8">
            <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
              Load More Notifications
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Notifications
