import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { fetchSources } from '../store/slices/sourcesSlice'
import { selectSources, selectSourcesLoading, selectSourcesPagination, selectSourcesFilters } from '../store/slices/sourcesSlice'
import { selectUser } from '../store/slices/authSlice'
import { 
  Search, 
  Filter, 
  Globe, 
  Star, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  Loader2,
  ChevronLeft,
  ChevronRight,
  ExternalLink
} from 'lucide-react'
import toast from 'react-hot-toast'

const Sources = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector(selectUser)
  const sources = useSelector(selectSources)
  const loading = useSelector(selectSourcesLoading)
  const pagination = useSelector(selectSourcesPagination)
  const filters = useSelector(selectSourcesFilters)

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedReliability, setSelectedReliability] = useState('')
  const [sortBy, setSortBy] = useState('recent')

  const categories = [
    'Politics', 'Technology', 'Science', 'Health', 'Business', 
    'Entertainment', 'Sports', 'World', 'Environment', 'Education'
  ]

  const reliabilityLevels = [
    { value: 'high', label: 'High (80-100%)', color: 'bg-green-100 text-green-800' },
    { value: 'medium', label: 'Medium (60-79%)', color: 'bg-yellow-100 text-yellow-800' },
    { value: 'low', label: 'Low (0-59%)', color: 'bg-red-100 text-red-800' }
  ]

  useEffect(() => {
    dispatch(fetchSources())
  }, [dispatch])

  useEffect(() => {
    // Apply filters when they change
    const sortParam = ['reliability', 'articles', 'name'].includes(sortBy) ? sortBy : undefined
    const params = {
      page: 1,
      search: searchTerm || undefined,
      category: selectedCategory ? selectedCategory.toLowerCase() : undefined,
      sort: sortParam
    }
    dispatch(fetchSources(params))
  }, [searchTerm, selectedCategory, sortBy, dispatch])

  const handleSearch = (e) => {
    e.preventDefault()
    // Search is handled by useEffect
  }

  const handleCategoryChange = (category) => {
    setSelectedCategory(selectedCategory === category ? '' : category)
  }

  const handleReliabilityChange = (level) => {
    setSelectedReliability(selectedReliability === level ? '' : level)
  }

  const handleSortChange = (sort) => {
    setSortBy(sort)
  }

  const clearFilters = () => {
    setSearchTerm('')
    setSelectedCategory('')
    setSelectedReliability('')
    setSortBy('recent')
  }

  const getReliabilityBadge = (score) => {
    if (score >= 80) {
      return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
        <CheckCircle className="w-3 h-3 mr-1" />
        High ({score}%)
      </span>
    } else if (score >= 60) {
      return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
        <Clock className="w-3 h-3 mr-1" />
        Medium ({score}%)
      </span>
    } else {
      return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
        <AlertTriangle className="w-3 h-3 mr-1" />
        Low ({score}%)
      </span>
    }
  }

  const getVerificationBadge = (isVerified) => {
    const config = isVerified
      ? { color: 'bg-green-100 text-green-800', icon: CheckCircle, label: 'Verified' }
      : { color: 'bg-gray-100 text-gray-800', icon: AlertTriangle, label: 'Unverified' }
    const Icon = config.icon
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        <Icon className="w-3 h-3 mr-1" />
        {config.label}
      </span>
    )
  }

  const handlePageChange = (page) => {
    const params = {
      page,
      search: searchTerm,
      category: selectedCategory,
      reliability: selectedReliability,
      sort: sortBy
    }
    dispatch(fetchSources(params))
  }

  const handleSourceClick = (sourceId) => {
    navigate(`/sources/${sourceId}`)
  }

  if (loading && sources.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading sources...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">News Sources</h1>
          <p className="text-gray-600 mt-2">
            Discover and evaluate the reliability of news sources. Rate sources and contribute to our community-driven fact-checking platform.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search sources by name, domain, or description..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </form>
            </div>

            {/* Category Filter */}
            <div>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value)}
              >
                <option value="recent">Most Recent</option>
                <option value="reliability">Highest Reliability</option>
                <option value="popularity">Most Popular</option>
                <option value="name">Name A-Z</option>
              </select>
            </div>
          </div>

          {/* Reliability Filter */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-gray-700">Reliability:</span>
              <div className="flex space-x-2">
                {reliabilityLevels.map((level) => (
                  <button
                    key={level.value}
                    onClick={() => handleReliabilityChange(level.value)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                      selectedReliability === level.value
                        ? level.color
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {level.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Active Filters */}
          {(searchTerm || selectedCategory || selectedReliability) && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-700">Active filters:</span>
                {searchTerm && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    Search: "{searchTerm}"
                    <button
                      onClick={() => setSearchTerm('')}
                      className="ml-1 hover:text-blue-600"
                    >
                      ×
                    </button>
                  </span>
                )}
                {selectedCategory && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Category: {selectedCategory}
                    <button
                      onClick={() => setSelectedCategory('')}
                      className="ml-1 hover:text-green-600"
                    >
                      ×
                    </button>
                  </span>
                )}
                {selectedReliability && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                    Reliability: {reliabilityLevels.find(l => l.value === selectedReliability)?.label}
                    <button
                      onClick={() => setSelectedReliability('')}
                      className="ml-1 hover:text-purple-600"
                    >
                      ×
                    </button>
                  </span>
                )}
                <button
                  onClick={clearFilters}
                  className="text-sm text-blue-600 hover:text-blue-800 underline"
                >
                  Clear all
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Sources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sources.map((source) => (
            <div
              key={source._id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => handleSourceClick(source._id)}
            >
              {/* Source Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <Globe className="w-5 h-5 text-blue-600" />
                      <h3 className="text-lg font-semibold text-gray-900 truncate">
                        {source.name}
                      </h3>
                    </div>
                    
                    {source.domain && (
                      <p className="text-sm text-gray-600 mb-2">
                        {source.domain}
                      </p>
                    )}
                  </div>
                </div>

                {/* Reliability and Verification */}
                <div className="flex items-center justify-between mb-3">
                  {getReliabilityBadge(source.reliability?.score ?? 0)}
                  {getVerificationBadge(!!source.verification?.isVerified)}
                </div>

                {/* Category */}
                {source.category && (
                  <span className="inline-block px-2.5 py-0.5 bg-gray-100 text-gray-700 text-xs rounded-full">
                    {source.category}
                  </span>
                )}
              </div>

              {/* Source Content */}
              <div className="p-6">
                {source.description && (
                  <p className="text-gray-700 text-sm mb-4 line-clamp-3">
                    {source.description}
                  </p>
                )}

                {/* Source Stats */}
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Eye className="w-4 h-4" />
                    <span>{source.views || 0} views</span>
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <MessageSquare className="w-4 h-4" />
                    <span>{source.annotations || 0} checks</span>
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <ThumbsUp className="w-4 h-4" />
                    <span>{source.upvotes || 0} upvotes</span>
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <ThumbsDown className="w-4 h-4" />
                    <span>{source.downvotes || 0} downvotes</span>
                  </div>
                </div>

                {/* Last Updated */}
                {source.updatedAt && (
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-xs text-gray-500">
                      Last updated: {new Date(source.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {!loading && sources.length === 0 && (
          <div className="text-center py-12">
            <Globe className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No sources found</h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your search criteria or filters.
            </p>
            <button
              onClick={clearFilters}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center">
            <nav className="flex items-center space-x-2">
              <button
                onClick={() => handlePageChange(pagination.page - 1)}
                disabled={pagination.page <= 1}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              
              {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`px-3 py-2 border rounded-md text-sm font-medium ${
                    page === pagination.page
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              ))}
              
              <button
                onClick={() => handlePageChange(pagination.page + 1)}
                disabled={pagination.page >= pagination.totalPages}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </nav>
          </div>
        )}

        {/* Loading More */}
        {loading && sources.length > 0 && (
          <div className="text-center py-8">
            <Loader2 className="w-6 h-6 text-blue-600 animate-spin mx-auto mb-2" />
            <p className="text-gray-600">Loading more sources...</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Sources
