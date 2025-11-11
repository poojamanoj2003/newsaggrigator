import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchArticleById } from '../store/slices/articlesSlice'
import { fetchAnnotationsByArticle } from '../store/slices/annotationsSlice'
import { selectCurrentArticle, selectArticlesLoading } from '../store/slices/articlesSlice'
import { selectAnnotationsByArticle, selectAnnotationsLoading } from '../store/slices/annotationsSlice'
import { selectUser } from '../store/slices/authSlice'
import { 
  ArrowLeft, 
  Share2, 
  Bookmark, 
  ThumbsUp, 
  ThumbsDown, 
  MessageSquare,
  Flag,
  Eye,
  Clock,
  User,
  Globe,
  Tag,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Loader2,
  ExternalLink
} from 'lucide-react'
import toast from 'react-hot-toast'

const ArticleDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const user = useSelector(selectUser)
  const article = useSelector(selectCurrentArticle)
  const articleLoading = useSelector(selectArticlesLoading)
  const annotations = useSelector(selectAnnotationsByArticle(id))
  const annotationsLoading = useSelector(selectAnnotationsLoading)

  const [showAnnotationForm, setShowAnnotationForm] = useState(false)
  const [selectedText, setSelectedText] = useState('')
  const [annotationForm, setAnnotationForm] = useState({
    claim: '',
    evidence: '',
    tags: ''
  })

  useEffect(() => {
    if (id) {
      dispatch(fetchArticleById(id))
      dispatch(fetchAnnotationsByArticle(id))
    }
  }, [id, dispatch])

  useEffect(() => {
    // Handle text selection for annotations
    const handleSelection = () => {
      const selection = window.getSelection()
      if (selection.toString().trim()) {
        setSelectedText(selection.toString().trim())
      }
    }

    document.addEventListener('mouseup', handleSelection)
    return () => document.removeEventListener('mouseup', handleSelection)
  }, [])

  const handleVote = async (type) => {
    if (!user) {
      toast.error('Please login to vote')
      return
    }

    // TODO: Implement actual voting
    toast.success(`${type === 'up' ? 'Upvoted' : 'Downvoted'} article`)
  }

  const handleBookmark = () => {
    if (!user) {
      toast.error('Please login to bookmark articles')
      return
    }

    // TODO: Implement actual bookmarking
    toast.success('Article bookmarked!')
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: article?.title,
        url: window.location.href
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      toast.success('Link copied to clipboard!')
    }
  }

  const handleAnnotationSubmit = async (e) => {
    e.preventDefault()
    
    if (!user) {
      toast.error('Please login to submit annotations')
      return
    }

    if (!annotationForm.claim.trim() || !annotationForm.evidence.trim()) {
      toast.error('Please fill in all required fields')
      return
    }

    // TODO: Implement actual annotation creation
    toast.success('Annotation submitted successfully!')
    setShowAnnotationForm(false)
    setAnnotationForm({ claim: '', evidence: '', tags: '' })
  }

  const handleAnnotationVote = async (annotationId, type) => {
    if (!user) {
      toast.error('Please login to vote on annotations')
      return
    }

    // TODO: Implement actual annotation voting
    toast.success(`${type === 'up' ? 'Upvoted' : 'Downvoted'} annotation`)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { color: 'bg-yellow-100 text-yellow-800', icon: Clock },
      approved: { color: 'bg-green-100 text-green-800', icon: CheckCircle },
      rejected: { color: 'bg-red-100 text-red-800', icon: XCircle }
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

  if (articleLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading article...</p>
        </div>
      </div>
    )
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Article Not Found</h1>
          <p className="text-gray-600 mb-6">The article you're looking for doesn't exist or has been removed.</p>
          <button
            onClick={() => navigate('/news-feed')}
            className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Back to News Feed
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/news-feed')}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Feed</span>
            </button>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={handleBookmark}
                className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                title="Bookmark article"
              >
                <Bookmark className="w-5 h-5" />
              </button>
              <button
                onClick={handleShare}
                className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-full transition-colors"
                title="Share article"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Article Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-3">
                {getStatusBadge(article.status)}
                <span className="text-sm text-gray-500">
                  {formatDate(article.createdAt)}
                </span>
              </div>
              
              <h1 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">
                {article.title}
              </h1>
              
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                {article.summary}
              </p>
            </div>
          </div>

          {/* Article Meta */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <User className="w-4 h-4" />
              <span>By {article.author?.username || 'Anonymous'}</span>
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Globe className="w-4 h-4" />
              <span>{article.source?.name || 'Unknown Source'}</span>
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Tag className="w-4 h-4" />
              <span>{article.category}</span>
            </div>
          </div>

          {/* Article Stats */}
          <div className="flex items-center justify-between py-4 border-t border-gray-200">
            <div className="flex items-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Eye className="w-4 h-4" />
                <span>{article.views || 0} views</span>
              </div>
              
              <div className="flex items-center space-x-1">
                <MessageSquare className="w-4 h-4" />
                <span>{annotations?.length || 0} annotations</span>
              </div>
            </div>

            {/* Voting */}
            <div className="flex items-center space-x-3">
              <button
                onClick={() => handleVote('up')}
                className="flex items-center space-x-1 px-3 py-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors"
              >
                <ThumbsUp className="w-4 h-4" />
                <span>{article.upvotes || 0}</span>
              </button>
              
              <button
                onClick={() => handleVote('down')}
                className="flex items-center space-x-1 px-3 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
              >
                <ThumbsDown className="w-4 h-4" />
                <span>{article.downvotes || 0}</span>
              </button>
            </div>
          </div>

          {/* Tags */}
          {article.tags && article.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-200">
              {article.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Article Content */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Article Content</h2>
          
          {article.content ? (
            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed">
                {article.content}
              </p>
            </div>
          ) : (
            <div className="text-center py-8">
              <ExternalLink className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">This article doesn't have full content available.</p>
              {article.url && (
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  <span>Read Full Article</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          )}
        </div>

        {/* Annotations Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Fact-Check Annotations ({annotations?.length || 0})
            </h2>
            
            {user && (
              <button
                onClick={() => setShowAnnotationForm(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Add Annotation
              </button>
            )}
          </div>

          {/* Annotation Form */}
          {showAnnotationForm && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-blue-900">Add New Annotation</h3>
                <button
                  onClick={() => setShowAnnotationForm(false)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  <XCircle className="w-5 h-5" />
                </button>
              </div>
              
              {selectedText && (
                <div className="bg-blue-100 border border-blue-300 rounded p-3 mb-4">
                  <p className="text-sm text-blue-800">
                    <strong>Selected text:</strong> "{selectedText}"
                  </p>
                </div>
              )}
              
              <form onSubmit={handleAnnotationSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-blue-900 mb-2">
                    Claim/Statement *
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-blue-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="What claim or statement are you fact-checking?"
                    value={annotationForm.claim}
                    onChange={(e) => setAnnotationForm({ ...annotationForm, claim: e.target.value })}
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-blue-900 mb-2">
                    Evidence/Source *
                  </label>
                  <input
                    type="url"
                    className="w-full px-3 py-2 border border-blue-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="https://example.com/evidence"
                    value={annotationForm.evidence}
                    onChange={(e) => setAnnotationForm({ ...annotationForm, evidence: e.target.value })}
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-blue-900 mb-2">
                    Tags (comma-separated)
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-blue-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="fact-check, evidence, source"
                    value={annotationForm.tags}
                    onChange={(e) => setAnnotationForm({ ...annotationForm, tags: e.target.value })}
                  />
                </div>
                
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowAnnotationForm(false)}
                    className="px-4 py-2 border border-blue-300 text-blue-700 rounded-md hover:bg-blue-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    Submit Annotation
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Annotations List */}
          {annotationsLoading ? (
            <div className="text-center py-8">
              <Loader2 className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-4" />
              <p className="text-gray-600">Loading annotations...</p>
            </div>
          ) : annotations && annotations.length > 0 ? (
            <div className="space-y-4">
              {annotations.map((annotation) => (
                <div
                  key={annotation._id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-gray-900">
                        {annotation.author?.username || 'Anonymous'}
                      </span>
                      <span className="text-sm text-gray-500">
                        {formatDate(annotation.createdAt)}
                      </span>
                    </div>
                    
                    <button className="text-gray-400 hover:text-red-600 transition-colors">
                      <Flag className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="mb-3">
                    <p className="text-gray-700 mb-2">
                      <strong>Claim:</strong> {annotation.claim}
                    </p>
                    <p className="text-gray-700">
                      <strong>Evidence:</strong>{' '}
                      <a
                        href={annotation.evidence}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 underline"
                      >
                        {annotation.evidence}
                      </a>
                    </p>
                  </div>
                  
                  {annotation.tags && annotation.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-3">
                      {annotation.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => handleAnnotationVote(annotation._id, 'up')}
                        className="flex items-center space-x-1 text-sm text-gray-600 hover:text-green-600 transition-colors"
                      >
                        <ThumbsUp className="w-4 h-4" />
                        <span>{annotation.upvotes || 0}</span>
                      </button>
                      
                      <button
                        onClick={() => handleAnnotationVote(annotation._id, 'down')}
                        className="flex items-center space-x-1 text-sm text-gray-600 hover:text-red-600 transition-colors"
                      >
                        <ThumbsDown className="w-4 h-4" />
                        <span>{annotation.downvotes || 0}</span>
                      </button>
                    </div>
                    
                    <div className="text-sm text-gray-500">
                      Credibility: {annotation.credibilityScore || 0}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p>No annotations yet. Be the first to fact-check this article!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ArticleDetail
