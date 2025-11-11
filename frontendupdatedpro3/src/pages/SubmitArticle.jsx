import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { createArticle } from '../store/slices/articlesSlice'
import { fetchSources } from '../store/slices/sourcesSlice'
import { selectSources, selectSourcesLoading, selectSourcesError } from '../store/slices/sourcesSlice'
import { selectUser, selectIsAuthenticated } from '../store/slices/authSlice'
import { 
  Link, 
  Globe, 
  FileText, 
  Tag, 
  AlertCircle, 
  CheckCircle,
  Loader2,
  Upload,
  ExternalLink
} from 'lucide-react'
import toast from 'react-hot-toast'

const SubmitArticle = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector(selectUser)
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const sources = useSelector(selectSources)
  const sourcesLoading = useSelector(selectSourcesLoading)
  const sourcesError = useSelector(selectSourcesError)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [urlContent, setUrlContent] = useState(null)
  const [parsingUrl, setParsingUrl] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isValid },
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      url: '',
      title: '',
      summary: '',
      content: '',
      category: '',
      tags: '',
      source: '',
    },
  })

  const watchedUrl = watch('url')

  useEffect(() => {
    dispatch(fetchSources({ limit: 100, sort: 'name' }))
  }, [dispatch])

  useEffect(() => {
    if (sourcesError) {
      toast.error(sourcesError)
    }
  }, [sourcesError])

  useEffect(() => {
    if (watchedUrl && watchedUrl.trim()) {
      handleUrlParse(watchedUrl.trim())
    }
  }, [watchedUrl])

  const handleUrlParse = async (url) => {
    if (!url || !url.startsWith('http')) return

    setParsingUrl(true)
    try {
      // TODO: Implement actual URL parsing API call
      // For now, simulate parsing with a timeout
      await new Promise(resolve => setTimeout(resolve, 2000))
      
              // Sample parsed content
      setUrlContent({
        title: 'Sample Article Title from URL',
        summary: 'This is a sample summary extracted from the provided URL. The content has been automatically parsed and can be edited before submission.',
        source: 'Sample News Source',
      })
      
      // Auto-fill form fields
      setValue('title', 'Sample Article Title from URL')
      setValue('summary', 'This is a sample summary extracted from the provided URL. The content has been automatically parsed and can be edited before submission.')
      
      toast.success('URL content parsed successfully!')
    } catch (error) {
      toast.error('Failed to parse URL content. Please fill in the details manually.')
    } finally {
      setParsingUrl(false)
    }
  }

  const onSubmit = async (data) => {
    if (!isAuthenticated) {
      toast.error('You must be logged in to submit articles')
      return
    }

    setIsSubmitting(true)
    try {
      if (!data.source) {
        setIsSubmitting(false)
        toast.error('Please select a source')
        return
      }
      // Prepare article data
      const articleData = {
        ...data,
        category: (data.category || '').toString().toLowerCase(),
        tags: data.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
        author: user._id,
        status: 'pending', // New articles start as pending
      }

      await dispatch(createArticle(articleData)).unwrap()
      toast.success('Article submitted successfully! It will be reviewed by our moderators.')
      navigate('/news')
    } catch (error) {
      toast.error(error.message || 'Failed to submit article')
    } finally {
      setIsSubmitting(false)
    }
  }

  const categories = [
    'Politics', 'Technology', 'Science', 'Health', 'Business', 
    'Entertainment', 'Sports', 'World', 'Environment', 'Education'
  ]

  const renderUrlParser = () => (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
      <div className="flex items-start space-x-3">
        <Globe className="w-5 h-5 text-blue-600 mt-0.5" />
        <div className="flex-1">
          <h3 className="text-sm font-medium text-blue-900 mb-2">URL Content Parser</h3>
          <p className="text-sm text-blue-700 mb-3">
            Paste a news article URL below and we'll automatically extract the title, summary, and source information.
          </p>
          
          <div className="relative">
            <input
              type="url"
              placeholder="https://example.com/news-article"
              className="w-full px-3 py-2 border border-blue-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-20"
              {...register('url', {
                pattern: {
                  value: /^https?:\/\/.+/,
                  message: 'Please enter a valid URL starting with http:// or https://'
                }
              })}
            />
            {parsingUrl && (
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
              </div>
            )}
          </div>
          
          {errors.url && (
            <p className="text-sm text-red-600 mt-1">{errors.url.message}</p>
          )}
        </div>
      </div>
    </div>
  )

  const renderParsedContent = () => {
    if (!urlContent) return null

    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
        <div className="flex items-start space-x-3">
          <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
          <div className="flex-1">
            <h3 className="text-sm font-medium text-green-900 mb-2">Content Parsed Successfully</h3>
            <div className="space-y-2 text-sm text-green-800">
              <p><strong>Title:</strong> {urlContent.title}</p>
              <p><strong>Summary:</strong> {urlContent.summary}</p>
              <p><strong>Source:</strong> {urlContent.source}</p>
            </div>
            <p className="text-xs text-green-600 mt-2">
              You can edit these fields below before submitting.
            </p>
          </div>
        </div>
      </div>
    )
  }

  const renderFormSection = (title, icon, children) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <div className="flex items-center space-x-2 mb-4">
        {icon}
        <h3 className="text-lg font-medium text-gray-900">{title}</h3>
      </div>
      {children}
    </div>
  )

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Authentication Required</h1>
            <p className="text-gray-600 mb-6">You must be logged in to submit articles.</p>
            <button
              onClick={() => navigate('/login')}
              className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Go to Login
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Submit Article</h1>
          <p className="text-gray-600 mt-2">
            Share news articles with the community. All submissions are reviewed by our moderators.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* URL Parser */}
          {renderUrlParser()}

          {/* Parsed Content Display */}
          {renderParsedContent()}

          {/* Article Details */}
          {renderFormSection(
            'Article Details',
            <FileText className="w-5 h-5 text-gray-600" />,
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Article Title *
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter the article title"
                  {...register('title', {
                    required: 'Article title is required',
                    minLength: {
                      value: 10,
                      message: 'Title must be at least 10 characters long'
                    }
                  })}
                />
                {errors.title && (
                  <p className="text-sm text-red-600 mt-1">{errors.title.message}</p>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Content *
                </label>
                <textarea
                  rows={8}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Paste or write the full article content here (min 100 characters)"
                  {...register('content', {
                    required: 'Article content is required',
                    minLength: {
                      value: 100,
                      message: 'Content must be at least 100 characters'
                    }
                  })}
                />
                {errors.content && (
                  <p className="text-sm text-red-600 mt-1">{errors.content.message}</p>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Summary *
                </label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Provide a brief summary of the article"
                  {...register('summary', {
                    required: 'Article summary is required',
                    minLength: {
                      value: 50,
                      message: 'Summary must be at least 50 characters long'
                    }
                  })}
                />
                {errors.summary && (
                  <p className="text-sm text-red-600 mt-1">{errors.summary.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category *
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  {...register('category', {
                    required: 'Please select a category'
                  })}
                >
                  <option value="">Select a category</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
                {errors.category && (
                  <p className="text-sm text-red-600 mt-1">{errors.category.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Source *
                </label>
                {sourcesLoading ? (
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md" disabled>
                    <option>Loading sources...</option>
                  </select>
                ) : sources && sources.length > 0 ? (
                  <>
                    <select
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      {...register('source', {
                        required: 'Please select a source'
                      })}
                    >
                      <option value="">Select a source</option>
                      {sources.map(source => (
                        <option key={source._id} value={source._id}>
                          {source.name}
                        </option>
                      ))}
                    </select>
                    {errors.source && (
                      <p className="text-sm text-red-600 mt-1">{errors.source.message}</p>
                    )}
                  </>
                ) : (
                  <>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter source name (no sources available)"
                      {...register('sourceName', {
                        required: 'Please provide a source name'
                      })}
                    />
                    <p className="text-sm text-gray-500 mt-1">No sources available yet. Enter a source name and continue.</p>
                    {errors.sourceName && (
                      <p className="text-sm text-red-600 mt-1">{errors.sourceName.message}</p>
                    )}
                  </>
                )}
              </div>
            </div>
          )}

          {/* Tags */}
          {renderFormSection(
            'Tags & Keywords',
            <Tag className="w-5 h-5 text-gray-600" />,
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tags (comma-separated)
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., technology, AI, machine learning, innovation"
                {...register('tags')}
              />
              <p className="text-sm text-gray-500 mt-1">
                Add relevant tags to help others discover your article. Separate multiple tags with commas.
              </p>
            </div>
          )}

          {/* Submission Guidelines */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div className="flex-1">
                <h3 className="text-sm font-medium text-yellow-900 mb-2">Submission Guidelines</h3>
                <ul className="text-sm text-yellow-800 space-y-1">
                  <li>• Ensure the article is from a legitimate news source</li>
                  <li>• Provide accurate and complete information</li>
                  <li>• Avoid duplicate submissions</li>
                  <li>• All submissions are reviewed by moderators</li>
                  <li>• Violations may result in account suspension</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => navigate('/news-feed')}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!isValid || isSubmitting || (Array.isArray(sources) && sources.length === 0)}
              className="px-8 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4" />
                  <span>Submit Article</span>
                </>
              )}
            </button>
          </div>
          {Array.isArray(sources) && sources.length === 0 && (
            <p className="text-sm text-gray-600 mt-3">
              No sources available. Ask an admin to add sources before submitting.
            </p>
          )}
        </form>
      </div>
    </div>
  )
}

export default SubmitArticle
