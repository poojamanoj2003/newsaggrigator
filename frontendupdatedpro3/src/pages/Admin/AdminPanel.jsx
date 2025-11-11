import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { selectUser } from '../../store/slices/authSlice'
import { adminAPI } from '../../api/adminAPI'
import { 
  Shield, 
  Users, 
  FileText, 
  MessageSquare, 
  Globe, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  ThumbsUp,
  ThumbsDown,
  Settings,
  BarChart3,
  Activity,
  Loader2,
  Search,
  Filter,
  MoreHorizontal,
  Edit3,
  Trash2,
  Ban,
  Check,
  X,
  Plus,
  Download,
  RefreshCw
} from 'lucide-react'
import toast from 'react-hot-toast'

const AdminPanel = () => {
  const navigate = useNavigate()
  const user = useSelector(selectUser)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [loading, setLoading] = useState(false)
  const [dashboard, setDashboard] = useState(null)

  // Dashboard stats from API
  const [stats, setStats] = useState({
    totalUsers: 1247,
    totalArticles: 892,
    totalAnnotations: 2156,
    totalSources: 156,
    pendingArticles: 23,
    flaggedContent: 8,
    activeUsers: 89,
    systemHealth: 'healthy'
  })

  const [pendingArticles, setPendingArticles] = useState([])

  const [flaggedContent, setFlaggedContent] = useState([])

  // Source management state
  const [sources, setSources] = useState([
    {
      id: '1',
      name: 'TechCrunch',
      domain: 'techcrunch.com',
      url: 'https://techcrunch.com',
      type: 'news',
      category: 'technology',
      description: 'Technology news and analysis',
      reliability: 85,
      status: 'active',
      createdAt: '2024-01-01T00:00:00Z'
    },
    {
      id: '2',
      name: 'Reuters',
      domain: 'reuters.com',
      url: 'https://www.reuters.com',
      type: 'news',
      category: 'world',
      description: 'International news agency',
      reliability: 92,
      status: 'active',
      createdAt: '2024-01-01T00:00:00Z'
    }
  ])
  const [showSourceModal, setShowSourceModal] = useState(false)
  const [editingSource, setEditingSource] = useState(null)
  const [sourceForm, setSourceForm] = useState({
    name: '',
    domain: '',
    url: '',
    type: 'news',
    category: 'general',
    description: ''
  })

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'moderation', label: 'Moderation', icon: Shield },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'content', label: 'Content', icon: FileText },
    { id: 'sources', label: 'Sources', icon: Globe },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'settings', label: 'Settings', icon: Settings }
  ]

  useEffect(() => {
    if (user && user.role !== 'admin') {
      navigate('/')
      toast.error('Access denied. Admin privileges required.')
    }
  }, [user, navigate])

  // Load dashboard and moderation data
  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        
        // Try to get dashboard stats from API, but fall back to sample data if it fails
        let dashRes = null
        try {
          dashRes = await adminAPI.getDashboardStats()
        } catch (error) {
          // API call failed, using sample data
        }

        const overview = dashRes?.data?.data?.stats?.overview || {}
        const moderation = dashRes?.data?.data?.stats?.moderation || {}

        setStats({
          totalUsers: overview.totalUsers || 1247,
          totalArticles: overview.totalArticles || 892,
          totalAnnotations: overview.totalAnnotations || 2156,
          totalSources: overview.totalSources || 156,
          pendingArticles: moderation.pendingArticles || 23,
          flaggedContent: (moderation.flaggedArticles || 0) + (moderation.flaggedAnnotations || 0) + (moderation.flaggedSources || 0) || 8,
          activeUsers: overview.activeUsers || 89,
          systemHealth: 'healthy'
        })

        // Load sample moderation queue data
        const samplePendingArticles = [
          {
            id: '1',
            title: 'AI Breakthrough in Medical Diagnosis',
            author: { username: 'john_doe' },
            status: 'pending',
            createdAt: '2024-01-15T16:00:00Z',
            submittedAt: '2024-01-15T16:00:00Z'
          },
          {
            id: '2',
            title: 'Climate Change Impact on Coastal Cities',
            author: { username: 'jane_smith' },
            status: 'pending',
            createdAt: '2024-01-15T14:45:00Z',
            submittedAt: '2024-01-15T14:45:00Z'
          }
        ]
        setPendingArticles(samplePendingArticles)

        const sampleFlaggedContent = [
          {
            id: '1',
            type: 'annotation',
            title: 'Fact-check on economic data',
            reason: 'Misleading information',
            reporter: 'user123',
            reportedAt: '2024-01-15T10:30:00Z',
            status: 'flagged'
          }
        ]
        setFlaggedContent(sampleFlaggedContent)

      } catch (e) {
        console.error('Error in dashboard load:', e)
        // Use sample data as fallback
        setStats({
          totalUsers: 1247,
          totalArticles: 892,
          totalAnnotations: 2156,
          totalSources: 156,
          pendingArticles: 23,
          flaggedContent: 8,
          activeUsers: 89,
          systemHealth: 'healthy'
        })
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const handleApproveArticle = async (articleId) => {
    setLoading(true)
    try {
      await adminAPI.approveArticle(articleId, { notes: 'Approved via admin panel' })
      setPendingArticles(prev => prev.filter(article => (article.id || article._id) !== articleId))
      toast.success('Article approved successfully')
    } catch (error) {
      toast.error('Failed to approve article')
    } finally {
      setLoading(false)
    }
  }

  const handleRejectArticle = async (articleId) => {
    setLoading(true)
    try {
      await adminAPI.rejectArticle(articleId, { reason: 'Does not meet guidelines' })
      setPendingArticles(prev => prev.filter(article => (article.id || article._id) !== articleId))
      toast.success('Article rejected successfully')
    } catch (error) {
      toast.error('Failed to reject article')
    } finally {
      setLoading(false)
    }
  }

  const handleResolveFlag = async (flagId, resolution) => {
    setLoading(true)
    try {
      // TODO: Implement actual flag resolution
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setFlaggedContent(prev => prev.filter(flag => flag.id !== flagId))
      toast.success(`Flag ${resolution === 'resolved' ? 'resolved' : 'dismissed'} successfully`)
    } catch (error) {
      toast.error('Failed to resolve flag')
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { color: 'bg-yellow-100 text-yellow-800', icon: Clock },
      approved: { color: 'bg-green-100 text-green-800', icon: CheckCircle },
      rejected: { color: 'bg-red-100 text-red-800', icon: XCircle },
      flagged: { color: 'bg-orange-100 text-orange-800', icon: AlertTriangle }
    }

    const config = statusConfig[status] || statusConfig.pending
    const Icon = config.icon

    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        <Icon className="w-3 h-3 mr-1" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    )
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'suspended':
        return 'bg-red-100 text-red-800 border-red-200'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const handleSourceAction = (sourceId, action) => {
    if (action === 'delete') {
      setSources(prev => prev.filter(source => source.id !== sourceId))
      toast.success('Source deleted successfully')
    } else if (action === 'edit') {
      const source = sources.find(s => s.id === sourceId)
      setEditingSource(source)
      setSourceForm({
        name: source.name,
        domain: source.domain,
        url: source.url,
        type: source.type,
        category: source.category,
        description: source.description
      })
      setShowSourceModal(true)
    }
  }

  const handleSourceSubmit = (e) => {
    e.preventDefault()
    
    if (editingSource) {
      // Update existing source
      setSources(prev => prev.map(source => 
        source.id === editingSource.id 
          ? { ...source, ...sourceForm }
          : source
      ))
      toast.success('Source updated successfully')
    } else {
      // Add new source
      const newSource = {
        id: Date.now().toString(),
        ...sourceForm,
        reliability: 75,
        status: 'active',
        createdAt: new Date().toISOString()
      }
      setSources(prev => [...prev, newSource])
      toast.success('Source added successfully')
    }
    
    setShowSourceModal(false)
    setEditingSource(null)
    setSourceForm({
      name: '',
      domain: '',
      url: '',
      type: 'news',
      category: 'general',
      description: ''
    })
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Shield className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
          <p className="text-gray-600 mb-6">You don't have permission to access the admin panel.</p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Go Home
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
          <p className="text-gray-600 mt-2">
            Manage the platform, moderate content, and monitor system health.
          </p>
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
            {/* Dashboard Tab */}
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                    <div className="flex items-center">
                      <Users className="w-8 h-8 text-blue-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-blue-600">Total Users</p>
                        <p className="text-2xl font-bold text-blue-900">{stats.totalUsers}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                    <div className="flex items-center">
                      <FileText className="w-8 h-8 text-green-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-green-600">Total Articles</p>
                        <p className="text-2xl font-bold text-green-900">{stats.totalArticles}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                    <div className="flex items-center">
                      <MessageSquare className="w-8 h-8 text-purple-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-purple-600">Total Annotations</p>
                        <p className="text-2xl font-bold text-purple-900">{stats.totalAnnotations}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
                    <div className="flex items-center">
                      <Globe className="w-8 h-8 text-orange-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-orange-600">Total Sources</p>
                        <p className="text-2xl font-bold text-orange-900">{stats.totalSources}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Pending Moderation</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Articles pending review</span>
                        <span className="text-sm font-medium text-yellow-600">{stats.pendingArticles}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Flagged content</span>
                        <span className="text-sm font-medium text-red-600">{stats.flaggedContent}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => setActiveTab('moderation')}
                      className="mt-4 w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                    >
                      Review Content
                    </button>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">System Health</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">System status</span>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          {stats.systemHealth}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Active users</span>
                        <span className="text-sm font-medium text-gray-900">{stats.activeUsers}</span>
                      </div>
                    </div>
                    <button className="mt-4 w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Moderation Tab */}
            {activeTab === 'moderation' && (
              <div className="space-y-6">
                {/* Pending Articles */}
                <div className="bg-white border border-gray-200 rounded-lg">
                  <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-medium text-gray-900">Pending Articles ({pendingArticles.length})</h3>
                  </div>
                  <div className="divide-y divide-gray-200">
                    {pendingArticles.map((article) => (
                      <div key={article.id} className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="text-lg font-medium text-gray-900 mb-2">{article.title}</h4>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-4">
                              <div>
                                <span className="font-medium">Author:</span> {article.author?.username || article.author}
                              </div>
                              <div>
                                <span className="font-medium">Source:</span> {article.source?.name || article.source}
                              </div>
                              <div>
                                <span className="font-medium">Category:</span> {article.category}
                              </div>
                              <div>
                                <span className="font-medium">Submitted:</span> {formatDate(article.createdAt || article.submittedAt)}
                              </div>
                            </div>
                            {getStatusBadge(article.status || 'pending')}
                          </div>
                          <div className="flex items-center space-x-2 ml-4">
                            <button
                              onClick={() => handleApproveArticle(article._id || article.id)}
                              disabled={loading}
                              className="px-3 py-1 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 disabled:opacity-50 transition-colors"
                            >
                              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Approve'}
                            </button>
                            <button
                              onClick={() => handleRejectArticle(article._id || article.id)}
                              disabled={loading}
                              className="px-3 py-1 bg-red-600 text-white text-sm rounded-md hover:bg-red-700 disabled:opacity-50 transition-colors"
                            >
                              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Reject'}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Flagged Content */}
                <div className="bg-white border border-gray-200 rounded-lg">
                  <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-medium text-gray-900">Flagged Content ({flaggedContent.length})</h3>
                  </div>
                  <div className="divide-y divide-gray-200">
                    {flaggedContent.map((flag) => (
                      <div key={flag.id} className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="text-lg font-medium text-gray-900 mb-2">{flag.title}</h4>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-4">
                              <div>
                                <span className="font-medium">Type:</span> {flag.type}
                              </div>
                              <div>
                                <span className="font-medium">Reason:</span> {flag.reason}
                              </div>
                              <div>
                                <span className="font-medium">Reporter:</span> {flag.reporter}
                              </div>
                              <div>
                                <span className="font-medium">Reported:</span> {formatDate(flag.reportedAt)}
                              </div>
                            </div>
                            {getStatusBadge(flag.status)}
                          </div>
                          <div className="flex items-center space-x-2 ml-4">
                            <button
                              onClick={() => handleResolveFlag(flag.id, 'resolved')}
                              disabled={loading}
                              className="px-3 py-1 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 disabled:opacity-50 transition-colors"
                            >
                              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Resolve'}
                            </button>
                            <button
                              onClick={() => handleResolveFlag(flag.id, 'dismissed')}
                              disabled={loading}
                              className="px-3 py-1 bg-gray-600 text-white text-sm rounded-md hover:bg-gray-700 disabled:opacity-50 transition-colors"
                            >
                              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Dismiss'}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Users Tab */}
            {activeTab === 'users' && (
              <div className="space-y-6">
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">User Management</h3>
                  <p className="text-gray-600">User management interface will be implemented here.</p>
                </div>
              </div>
            )}

            {/* Content Tab */}
            {activeTab === 'content' && (
              <div className="space-y-6">
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Content Management</h3>
                  <p className="text-gray-600">Content management interface will be implemented here.</p>
                </div>
              </div>
            )}

            {/* Sources Tab */}
            {activeTab === 'sources' && (
              <div className="space-y-6">
                <div className="bg-white border border-gray-200 rounded-lg">
                  <div className="px-6 py-4 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-medium text-gray-900">Source Management</h3>
                      <button
                        onClick={() => setShowSourceModal(true)}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Add Source
                      </button>
                    </div>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Source
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Type
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Category
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Reliability
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {sources.map((source) => (
                          <tr key={source.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div>
                                <div className="text-sm font-medium text-gray-900">{source.name}</div>
                                <div className="text-sm text-gray-500">{source.domain}</div>
                                <div className="text-xs text-gray-400">{source.url}</div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {source.type.charAt(0).toUpperCase() + source.type.slice(1)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {source.category.charAt(0).toUpperCase() + source.category.slice(1)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                                  <div 
                                    className="bg-green-600 h-2 rounded-full" 
                                    style={{ width: `${source.reliability}%` }}
                                  ></div>
                                </div>
                                <span className="text-sm text-gray-900">{source.reliability}%</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 py-1 text-xs rounded-full border ${getStatusColor(source.status)}`}>
                                {source.status.charAt(0).toUpperCase() + source.status.slice(1)}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => handleSourceAction(source.id, 'edit')}
                                  className="inline-flex items-center px-3 py-1 border border-gray-300 text-xs font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                                >
                                  <Edit3 className="w-3 h-3 mr-1" />
                                  Edit
                                </button>
                                
                                <button
                                  onClick={() => handleSourceAction(source.id, 'delete')}
                                  className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                                >
                                  <Trash2 className="w-3 h-3 mr-1" />
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Users Tab */}
            {activeTab === 'users' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
                  <div className="flex items-center space-x-2">
                    <button className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                      <Download className="w-4 h-4 mr-2" />
                      Export Users
                    </button>
                    <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                      <Plus className="w-4 h-4 mr-2" />
                      Add User
                    </button>
                  </div>
                </div>

                {/* User Statistics */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <Users className="h-8 w-8 text-blue-600" />
                      </div>
                      <div className="ml-5 w-0 flex-1">
                        <dl>
                          <dt className="text-sm font-medium text-gray-500 truncate">Total Users</dt>
                          <dd className="text-lg font-medium text-gray-900">{stats.totalUsers}</dd>
                        </dl>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <Activity className="h-8 w-8 text-green-600" />
                      </div>
                      <div className="ml-5 w-0 flex-1">
                        <dl>
                          <dt className="text-sm font-medium text-gray-500 truncate">Active Users</dt>
                          <dd className="text-lg font-medium text-gray-900">{stats.activeUsers}</dd>
                        </dl>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <Shield className="h-8 w-8 text-yellow-600" />
                      </div>
                      <div className="ml-5 w-0 flex-1">
                        <dl>
                          <dt className="text-sm font-medium text-gray-500 truncate">Moderators</dt>
                          <dd className="text-lg font-medium text-gray-900">12</dd>
                        </dl>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <AlertTriangle className="h-8 w-8 text-red-600" />
                      </div>
                      <div className="ml-5 w-0 flex-1">
                        <dl>
                          <dt className="text-sm font-medium text-gray-500 truncate">Suspended</dt>
                          <dd className="text-lg font-medium text-gray-900">3</dd>
                        </dl>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Users Table */}
                <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-medium text-gray-900">All Users</h3>
                      <div className="flex items-center space-x-2">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                          <input
                            type="text"
                            placeholder="Search users..."
                            className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                        <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option value="">All Roles</option>
                          <option value="user">User</option>
                          <option value="moderator">Moderator</option>
                          <option value="admin">Admin</option>
                        </select>
                        <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option value="">All Status</option>
                          <option value="active">Active</option>
                          <option value="suspended">Suspended</option>
                          <option value="banned">Banned</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reputation</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {/* Sample user data */}
                        {[
                          { id: 1, username: 'john_doe', email: 'john@example.com', role: 'user', status: 'active', reputation: 1250, joined: '2024-01-15' },
                          { id: 2, username: 'jane_smith', email: 'jane@example.com', role: 'moderator', status: 'active', reputation: 3420, joined: '2023-11-20' },
                          { id: 3, username: 'admin_user', email: 'admin@example.com', role: 'admin', status: 'active', reputation: 5670, joined: '2023-08-10' },
                          { id: 4, username: 'spam_user', email: 'spam@example.com', role: 'user', status: 'suspended', reputation: 50, joined: '2024-02-01' }
                        ].map((user) => (
                          <tr key={user.id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="h-10 w-10 flex-shrink-0">
                                  <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                                    <span className="text-sm font-medium text-gray-700">{user.username.charAt(0).toUpperCase()}</span>
                                  </div>
                                </div>
                                <div className="ml-4">
                                  <div className="text-sm font-medium text-gray-900">{user.username}</div>
                                  <div className="text-sm text-gray-500">{user.email}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                user.role === 'admin' ? 'bg-red-100 text-red-800' :
                                user.role === 'moderator' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-blue-100 text-blue-800'
                              }`}>
                                {user.role}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                user.status === 'active' ? 'bg-green-100 text-green-800' :
                                user.status === 'suspended' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-red-100 text-red-800'
                              }`}>
                                {user.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.reputation}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.joined}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <div className="flex items-center space-x-2">
                                <button className="text-blue-600 hover:text-blue-900">
                                  <Eye className="w-4 h-4" />
                                </button>
                                <button className="text-yellow-600 hover:text-yellow-900">
                                  <Edit3 className="w-4 h-4" />
                                </button>
                                {user.status === 'active' ? (
                                  <button className="text-red-600 hover:text-red-900">
                                    <Ban className="w-4 h-4" />
                                  </button>
                                ) : (
                                  <button className="text-green-600 hover:text-green-900">
                                    <Check className="w-4 h-4" />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Content Tab */}
            {activeTab === 'content' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Content Management</h2>
                  <div className="flex items-center space-x-2">
                    <button className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Refresh
                    </button>
                  </div>
                </div>

                {/* Content Statistics */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <FileText className="h-8 w-8 text-blue-600" />
                      </div>
                      <div className="ml-5 w-0 flex-1">
                        <dl>
                          <dt className="text-sm font-medium text-gray-500 truncate">Total Articles</dt>
                          <dd className="text-lg font-medium text-gray-900">{stats.totalArticles}</dd>
                        </dl>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <MessageSquare className="h-8 w-8 text-green-600" />
                      </div>
                      <div className="ml-5 w-0 flex-1">
                        <dl>
                          <dt className="text-sm font-medium text-gray-500 truncate">Total Annotations</dt>
                          <dd className="text-lg font-medium text-gray-900">{stats.totalAnnotations}</dd>
                        </dl>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <Clock className="h-8 w-8 text-yellow-600" />
                      </div>
                      <div className="ml-5 w-0 flex-1">
                        <dl>
                          <dt className="text-sm font-medium text-gray-500 truncate">Pending Review</dt>
                          <dd className="text-lg font-medium text-gray-900">{stats.pendingArticles}</dd>
                        </dl>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <AlertTriangle className="h-8 w-8 text-red-600" />
                      </div>
                      <div className="ml-5 w-0 flex-1">
                        <dl>
                          <dt className="text-sm font-medium text-gray-500 truncate">Flagged Content</dt>
                          <dd className="text-lg font-medium text-gray-900">{stats.flaggedContent}</dd>
                        </dl>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Tabs */}
                <div className="bg-white border border-gray-200 rounded-lg">
                  <div className="border-b border-gray-200">
                    <nav className="-mb-px flex space-x-8 px-6">
                      {['Articles', 'Annotations', 'Comments', 'Reports'].map((tab) => (
                        <button
                          key={tab}
                          className={`py-4 px-1 border-b-2 font-medium text-sm ${
                            tab === 'Articles'
                              ? 'border-blue-500 text-blue-600'
                              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          {tab}
                        </button>
                      ))}
                    </nav>
                  </div>
                  
                  <div className="p-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-medium text-gray-900">Recent Articles</h3>
                        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
                      </div>
                      
                      <div className="space-y-3">
                        {pendingArticles.slice(0, 5).map((article) => (
                          <div key={article.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex-1">
                              <h4 className="text-sm font-medium text-gray-900">{article.title}</h4>
                              <p className="text-sm text-gray-500">by {article.author?.username || article.author} • {formatDate(article.createdAt || article.submittedAt)}</p>
                            </div>
                            <div className="flex items-center space-x-2">
                              {getStatusBadge(article.status || 'pending')}
                              <button className="text-blue-600 hover:text-blue-700">
                                <Eye className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Analytics Tab */}
            {activeTab === 'analytics' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h2>
                  <div className="flex items-center space-x-2">
                    <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="7">Last 7 days</option>
                      <option value="30">Last 30 days</option>
                      <option value="90">Last 90 days</option>
                      <option value="365">Last year</option>
                    </select>
                    <button className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                      <Download className="w-4 h-4 mr-2" />
                      Export Report
                    </button>
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <TrendingUp className="h-8 w-8 text-green-600" />
                      </div>
                      <div className="ml-5 w-0 flex-1">
                        <dl>
                          <dt className="text-sm font-medium text-gray-500 truncate">Growth Rate</dt>
                          <dd className="text-lg font-medium text-gray-900">+12.5%</dd>
                        </dl>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <Users className="h-8 w-8 text-blue-600" />
                      </div>
                      <div className="ml-5 w-0 flex-1">
                        <dl>
                          <dt className="text-sm font-medium text-gray-500 truncate">User Engagement</dt>
                          <dd className="text-lg font-medium text-gray-900">78.3%</dd>
                        </dl>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <ThumbsUp className="h-8 w-8 text-yellow-600" />
                      </div>
                      <div className="ml-5 w-0 flex-1">
                        <dl>
                          <dt className="text-sm font-medium text-gray-500 truncate">Content Quality</dt>
                          <dd className="text-lg font-medium text-gray-900">4.2/5.0</dd>
                        </dl>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <Activity className="h-8 w-8 text-purple-600" />
                      </div>
                      <div className="ml-5 w-0 flex-1">
                        <dl>
                          <dt className="text-sm font-medium text-gray-500 truncate">Response Time</dt>
                          <dd className="text-lg font-medium text-gray-900">2.4s</dd>
                        </dl>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Charts and Graphs */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">User Activity Over Time</h3>
                    <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                      <div className="text-center text-gray-500">
                        <BarChart3 className="w-12 h-12 mx-auto mb-2" />
                        <p>Chart visualization would go here</p>
                        <p className="text-sm">Showing user activity trends</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Content Distribution</h3>
                    <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                      <div className="text-center text-gray-500">
                        <TrendingUp className="w-12 h-12 mx-auto mb-2" />
                        <p>Pie chart would go here</p>
                        <p className="text-sm">Showing content by category</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Detailed Analytics */}
                <div className="bg-white border border-gray-200 rounded-lg">
                  <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-medium text-gray-900">Top Performing Content</h3>
                  </div>
                  <div className="p-6">
                    <div className="space-y-4">
                      {[
                        { title: 'AI Breakthrough in Medical Diagnosis', views: 15420, engagement: 89.2, category: 'Technology' },
                        { title: 'Climate Change Impact on Coastal Cities', views: 12850, engagement: 76.8, category: 'Environment' },
                        { title: 'Economic Recovery Post-Pandemic', views: 11230, engagement: 82.1, category: 'Business' }
                      ].map((content, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex-1">
                            <h4 className="text-sm font-medium text-gray-900">{content.title}</h4>
                            <p className="text-sm text-gray-500">{content.category} • {content.views.toLocaleString()} views</p>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium text-gray-900">{content.engagement}%</div>
                            <div className="text-xs text-gray-500">Engagement</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">System Settings</h2>
                  <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                    <Settings className="w-4 h-4 mr-2" />
                    Save Changes
                  </button>
                </div>

                {/* General Settings */}
                <div className="bg-white border border-gray-200 rounded-lg">
                  <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-medium text-gray-900">General Settings</h3>
                  </div>
                  <div className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Site Name</label>
                        <input
                          type="text"
                          defaultValue="News Aggregator Platform"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Site Description</label>
                        <input
                          type="text"
                          defaultValue="Community-driven news aggregation and fact-checking platform"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Admin Email</label>
                        <input
                          type="email"
                          defaultValue="admin@example.com"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Time Zone</label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option value="UTC">UTC</option>
                          <option value="EST">Eastern Time</option>
                          <option value="PST">Pacific Time</option>
                          <option value="GMT">Greenwich Mean Time</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Settings */}
                <div className="bg-white border border-gray-200 rounded-lg">
                  <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-medium text-gray-900">Content Settings</h3>
                  </div>
                  <div className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Auto-approve Articles</label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option value="false">Disabled</option>
                          <option value="true">Enabled</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Moderation Queue Size</label>
                        <input
                          type="number"
                          defaultValue="50"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Max Article Length</label>
                        <input
                          type="number"
                          defaultValue="5000"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Content Categories</label>
                        <input
                          type="text"
                          defaultValue="politics,technology,science,health,business,sports,entertainment"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* User Settings */}
                <div className="bg-white border border-gray-200 rounded-lg">
                  <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-medium text-gray-900">User Settings</h3>
                  </div>
                  <div className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">User Registration</label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option value="open">Open</option>
                          <option value="invite">Invite Only</option>
                          <option value="closed">Closed</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Verification</label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option value="required">Required</option>
                          <option value="optional">Optional</option>
                          <option value="disabled">Disabled</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Default User Role</label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option value="user">User</option>
                          <option value="moderator">Moderator</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reputation Threshold</label>
                        <input
                          type="number"
                          defaultValue="100"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* System Settings */}
                <div className="bg-white border border-gray-200 rounded-lg">
                  <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-medium text-gray-900">System Settings</h3>
                  </div>
                  <div className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Mode</label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option value="false">Disabled</option>
                          <option value="true">Enabled</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Debug Mode</label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option value="false">Disabled</option>
                          <option value="true">Enabled</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Log Level</label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option value="error">Error</option>
                          <option value="warn">Warning</option>
                          <option value="info">Info</option>
                          <option value="debug">Debug</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Session Timeout</label>
                        <input
                          type="number"
                          defaultValue="3600"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Source Modal */}
        {showSourceModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  {editingSource ? 'Edit Source' : 'Add New Source'}
                </h3>
                <button
                  onClick={() => {
                    setShowSourceModal(false)
                    setEditingSource(null)
                    setSourceForm({
                      name: '',
                      domain: '',
                      url: '',
                      type: 'news',
                      category: 'general',
                      description: ''
                    })
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleSourceSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Source Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={sourceForm.name}
                    onChange={(e) => setSourceForm(prev => ({ ...prev, name: e.target.value }))}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., TechCrunch"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Domain *
                  </label>
                  <input
                    type="text"
                    required
                    value={sourceForm.domain}
                    onChange={(e) => setSourceForm(prev => ({ ...prev, domain: e.target.value }))}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., techcrunch.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    URL *
                  </label>
                  <input
                    type="url"
                    required
                    value={sourceForm.url}
                    onChange={(e) => setSourceForm(prev => ({ ...prev, url: e.target.value }))}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="https://techcrunch.com"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Type
                    </label>
                    <select
                      value={sourceForm.type}
                      onChange={(e) => setSourceForm(prev => ({ ...prev, type: e.target.value }))}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="news">News</option>
                      <option value="blog">Blog</option>
                      <option value="journal">Journal</option>
                      <option value="magazine">Magazine</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Category
                    </label>
                    <select
                      value={sourceForm.category}
                      onChange={(e) => setSourceForm(prev => ({ ...prev, category: e.target.value }))}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="general">General</option>
                      <option value="technology">Technology</option>
                      <option value="science">Science</option>
                      <option value="politics">Politics</option>
                      <option value="business">Business</option>
                      <option value="sports">Sports</option>
                      <option value="entertainment">Entertainment</option>
                      <option value="health">Health</option>
                      <option value="world">World</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={sourceForm.description}
                    onChange={(e) => setSourceForm(prev => ({ ...prev, description: e.target.value }))}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    rows="3"
                    placeholder="Brief description of the source..."
                  />
                </div>
                
                <div className="flex items-center justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowSourceModal(false)
                      setEditingSource(null)
                      setSourceForm({
                        name: '',
                        domain: '',
                        url: '',
                        type: 'news',
                        category: 'general',
                        description: ''
                      })
                    }}
                    className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    {editingSource ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminPanel
