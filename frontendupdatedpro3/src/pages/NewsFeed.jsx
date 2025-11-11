import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchArticles, fetchArticlesByCategory } from '../store/slices/articlesSlice'
import { selectArticles, selectArticlesLoading, selectArticlesError, selectArticlesPagination } from '../store/slices/articlesSlice'
import { selectSources } from '../store/slices/sourcesSlice'
import { fetchSources } from '../store/slices/sourcesSlice'
import { 
  Clock, 
  User, 
  Eye, 
  MessageSquare, 
  ThumbsUp, 
  ThumbsDown,
  Filter,
  Search,
  TrendingUp,
  Bookmark,
  Share2,
  MoreHorizontal
} from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import toast from 'react-hot-toast'

const NewsFeed = () => {
  const dispatch = useDispatch()
  const articles = useSelector(selectArticles)
  const loading = useSelector(selectArticlesLoading)
  const error = useSelector(selectArticlesError)
  const pagination = useSelector(selectArticlesPagination)
  const articleList = Array.isArray(articles) ? articles : []
  const currentPage = typeof pagination?.page === 'number' ? pagination.page : 1
  const totalPages = typeof pagination?.totalPages === 'number' ? pagination.totalPages : 1
  const sources = useSelector(selectSources)

  const [filters, setFilters] = useState({
    category: '',
    source: '',
    sort: 'recent',
    search: '',
  })
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    dispatch(fetchArticles())
    dispatch(fetchSources())
  }, [dispatch])

  useEffect(() => {
    if (error) {
      toast.error(error)
    }
  }, [error])

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const handleSearch = () => {
    const params = { ...filters, page: 1 }
    dispatch(fetchArticles(params))
  }

  const handleCategoryFilter = (category) => {
    if (category === filters.category) {
      // If same category clicked, clear filter
      setFilters(prev => ({ ...prev, category: '' }))
      dispatch(fetchArticles())
    } else {
      // Set new category filter
      setFilters(prev => ({ ...prev, category }))
      dispatch(fetchArticlesByCategory(category))
    }
  }

  const handleLoadMore = () => {
    const nextPage = currentPage + 1
    const params = { ...filters, page: nextPage }
    dispatch(fetchArticles(params))
  }

  const handleVote = (articleId, voteType) => {
    // TODO: Implement voting functionality
    toast.success(`${voteType === 'up' ? 'Upvoted' : 'Downvoted'} article`)
  }

  const handleBookmark = (articleId) => {
    // TODO: Implement bookmark functionality
    toast.success('Article bookmarked')
  }

  const handleShare = (articleId) => {
    // TODO: Implement share functionality
    if (navigator.share) {
      navigator.share({
        title: 'Check out this article',
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      toast.success('Link copied to clipboard')
    }
  }

  const categories = [
    'Politics', 'Technology', 'Science', 'Health', 'Business', 
    'Entertainment', 'Sports', 'World', 'Environment', 'Education'
  ]

  const sortOptions = [
    { value: 'recent', label: 'Most Recent' },
    { value: 'popular', label: 'Most Popular' },
    { value: 'trending', label: 'Trending' },
    { value: 'views', label: 'Most Viewed' },
  ]

  const renderArticleCard = (article) => (
    <div key={article._id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-100">
      <div className="p-6">
        {/* Article Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
              {(article.source?.name || '').charAt(0) || 'N'}
            </div>
            <div>
              <p className="font-medium text-gray-900">{article.source?.name || 'Unknown Source'}</p>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <Clock className="w-4 h-4" />
                <span>{formatDistanceToNow(new Date(article.createdAt), { addSuffix: true })}</span>
                <span>•</span>
                <User className="w-4 h-4" />
                <span>{article.author?.username || 'Anonymous'}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => handleBookmark(article._id)}
              className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-full transition-colors"
            >
              <Bookmark className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleShare(article._id)}
              className="p-2 text-gray-400 hover:text-green-500 hover:bg-green-50 rounded-full transition-colors"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-full transition-colors">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Article Content */}
        <div className="mb-4">
          <h2 className="text-xl font-bold text-gray-900 mb-2 hover:text-blue-600 transition-colors cursor-pointer">
            {article.title}
          </h2>
          <p className="text-gray-600 line-clamp-3">{article.summary}</p>
        </div>

        {/* Article Tags */}
        {article.tags && article.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {article.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full hover:bg-blue-200 transition-colors cursor-pointer"
                onClick={() => handleCategoryFilter(tag)}
              >
                {tag}
              </span>
            ))}
            {article.tags.length > 3 && (
              <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                +{article.tags.length - 3} more
              </span>
            )}
          </div>
        )}

        {/* Article Stats */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <Eye className="w-4 h-4" />
              <span>{(article.statistics?.views ?? article.views ?? 0)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <MessageSquare className="w-4 h-4" />
              <span>{article.annotationCount || 0}</span>
            </div>
            <div className="flex items-center space-x-1">
              <ThumbsUp className="w-4 h-4" />
              <span>{(article.statistics?.upvotes ?? article.upvotes ?? 0)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <ThumbsDown className="w-4 h-4" />
              <span>{(article.statistics?.downvotes ?? article.downvotes ?? 0)}</span>
            </div>
          </div>

          {/* Vote Buttons */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => handleVote(article._id, 'up')}
              className="p-2 text-gray-400 hover:text-green-500 hover:bg-green-50 rounded-full transition-colors"
            >
              <ThumbsUp className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleVote(article._id, 'down')}
              className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
            >
              <ThumbsDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )

  const renderFilters = () => (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors"
        >
          <Filter className="w-4 h-4" />
          <span>{showFilters ? 'Hide' : 'Show'} Filters</span>
        </button>
      </div>

      {showFilters && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <select
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
            <select
              value={filters.sort}
              onChange={(e) => handleFilterChange('sort', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Quick Category Filters */}
      <div className="mt-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Quick Filters</label>
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => handleCategoryFilter(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filters.category === category
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Apply Filters Button */}
      <div className="mt-4 flex justify-end">
        <button
          onClick={handleSearch}
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Search className="w-4 h-4" />
          <span>Apply Filters</span>
        </button>
      </div>
    </div>
  )

  if (loading && articleList.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-md p-6 mb-6">
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-full mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">News Feed</h1>
              <p className="text-gray-600 mt-2">Stay informed with the latest news and fact-checked articles</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <TrendingUp className="w-4 h-4" />
                <span>{articleList.length} articles</span>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        {renderFilters()}

        {/* Articles Grid */}
        <div className="space-y-6">
          {articleList.map(renderArticleCard)}
        </div>

        {/* Load More Button */}
        {currentPage < totalPages && (
          <div className="text-center mt-8">
            <button
              onClick={handleLoadMore}
              disabled={loading}
              className="px-8 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Loading...' : 'Load More Articles'}
            </button>
          </div>
        )}

        {/* No Articles Message */}
        {!loading && articleList.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No articles found</h3>
            <p className="text-gray-600">Try adjusting your filters or search terms</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default NewsFeed
