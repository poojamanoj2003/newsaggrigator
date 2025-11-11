import React, { useState, useRef, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { createAnnotation } from '../../store/slices/annotationsSlice'
import { 
  AlertCircle, 
  CheckCircle, 
  XCircle, 
  HelpCircle, 
  Link, 
  Plus,
  Trash2,
  Eye,
  EyeOff
} from 'lucide-react'

const AnnotationForm = ({ articleId, onClose, highlightedText = '' }) => {
  const dispatch = useDispatch()
  const user = useSelector(state => state.auth.user)
  const isLoading = useSelector(state => state.annotations.isLoading)
  
  const [formData, setFormData] = useState({
    type: 'fact_check',
    claim: {
      text: '',
      highlightedText: highlightedText,
      startOffset: 0,
      endOffset: 0
    },
    evidence: {
      sources: [{ url: '', title: '', description: '', reliability: 50 }],
      summary: '',
      conclusion: 'unverified',
      confidence: 3
    }
  })
  
  const [errors, setErrors] = useState({})
  const [showPreview, setShowPreview] = useState(false)
  const [selectedText, setSelectedText] = useState(highlightedText)

  // Text selection handler
  const handleTextSelection = () => {
    const selection = window.getSelection()
    if (selection.toString().length > 0) {
      const text = selection.toString()
      setSelectedText(text)
      setFormData(prev => ({
        ...prev,
        claim: {
          ...prev.claim,
          highlightedText: text,
          startOffset: 0, // This would need more complex logic for actual offset
          endOffset: text.length
        }
      }))
    }
  }

  // Add evidence source
  const addEvidenceSource = () => {
    setFormData(prev => ({
      ...prev,
      evidence: {
        ...prev.evidence,
        sources: [...prev.evidence.sources, { url: '', title: '', description: '', reliability: 50 }]
      }
    }))
  }

  // Remove evidence source
  const removeEvidenceSource = (index) => {
    setFormData(prev => ({
      ...prev,
      evidence: {
        ...prev.evidence,
        sources: prev.evidence.sources.filter((_, i) => i !== index)
      }
    }))
  }

  // Update evidence source
  const updateEvidenceSource = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      evidence: {
        ...prev.evidence,
        sources: prev.evidence.sources.map((source, i) => 
          i === index ? { ...source, [field]: value } : source
        )
      }
    }))
  }

  // Form validation
  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.claim.text.trim()) {
      newErrors.claimText = 'Claim text is required'
    }
    
    if (!formData.claim.highlightedText.trim()) {
      newErrors.highlightedText = 'Please select text to annotate'
    }
    
    if (!formData.evidence.summary.trim()) {
      newErrors.evidenceSummary = 'Evidence summary is required'
    }
    
    if (formData.evidence.sources.length === 0) {
      newErrors.sources = 'At least one evidence source is required'
    }
    
    formData.evidence.sources.forEach((source, index) => {
      if (!source.url.trim()) {
        newErrors[`source${index}Url`] = 'Source URL is required'
      }
    })
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    try {
      await dispatch(createAnnotation({
        articleId,
        ...formData
      })).unwrap()
      
      onClose()
    } catch (error) {
      console.error('Failed to create annotation:', error)
    }
  }

  // Handle input changes
  const handleChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.')
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }))
    }
  }

  if (!user) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-center space-x-2 text-yellow-800">
          <AlertCircle className="w-5 h-5" />
          <span>Please log in to create fact-check annotations.</span>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white border border-neutral-200 rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-neutral-900">Create Fact-Check Annotation</h3>
        <button
          onClick={onClose}
          className="text-neutral-400 hover:text-neutral-600 transition-colors"
        >
          <XCircle className="w-6 h-6" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Annotation Type */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            Annotation Type
          </label>
          <select
            value={formData.type}
            onChange={(e) => handleChange('type', e.target.value)}
            className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="fact_check">Fact Check</option>
            <option value="correction">Correction</option>
            <option value="context">Context</option>
            <option value="source_verification">Source Verification</option>
          </select>
        </div>

        {/* Text Selection */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            Selected Text
          </label>
          <div className="relative">
            <textarea
              value={formData.claim.highlightedText}
              onChange={(e) => handleChange('claim.highlightedText', e.target.value)}
              placeholder="Select text from the article to annotate..."
              className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              rows={3}
            />
            <button
              type="button"
              onClick={handleTextSelection}
              className="absolute top-2 right-2 p-1 text-neutral-400 hover:text-neutral-600 transition-colors"
              title="Select text from article"
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>
          {errors.highlightedText && (
            <p className="text-red-600 text-sm mt-1">{errors.highlightedText}</p>
          )}
        </div>

        {/* Claim */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            Your Claim
          </label>
          <textarea
            value={formData.claim.text}
            onChange={(e) => handleChange('claim.text', e.target.value)}
            placeholder="Describe what you're fact-checking or correcting..."
            className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            rows={4}
          />
          {errors.claimText && (
            <p className="text-red-600 text-sm mt-1">{errors.claimText}</p>
          )}
        </div>

        {/* Evidence Sources */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="block text-sm font-medium text-neutral-700">
              Evidence Sources
            </label>
            <button
              type="button"
              onClick={addEvidenceSource}
              className="flex items-center space-x-1 text-primary-600 hover:text-primary-700 text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              <span>Add Source</span>
            </button>
          </div>
          
          <div className="space-y-3">
            {formData.evidence.sources.map((source, index) => (
              <div key={index} className="border border-neutral-200 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-neutral-600">Source {index + 1}</span>
                  {formData.evidence.sources.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeEvidenceSource(index)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-neutral-600 mb-1">URL *</label>
                    <input
                      type="url"
                      value={source.url}
                      onChange={(e) => updateEvidenceSource(index, 'url', e.target.value)}
                      placeholder="https://example.com"
                      className="w-full px-2 py-1 text-sm border border-neutral-300 rounded focus:outline-none focus:ring-1 focus:ring-primary-500"
                    />
                    {errors[`source${index}Url`] && (
                      <p className="text-red-600 text-xs mt-1">{errors[`source${index}Url`]}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-xs font-medium text-neutral-600 mb-1">Title</label>
                    <input
                      type="text"
                      value={source.title}
                      onChange={(e) => updateEvidenceSource(index, 'title', e.target.value)}
                      placeholder="Source title"
                      className="w-full px-2 py-1 text-sm border border-neutral-300 rounded focus:outline-none focus:ring-1 focus:ring-primary-500"
                    />
                  </div>
                </div>
                
                <div className="mt-2">
                  <label className="block text-xs font-medium text-neutral-600 mb-1">Description</label>
                  <textarea
                    value={source.description}
                    onChange={(e) => updateEvidenceSource(index, 'description', e.target.value)}
                    placeholder="Brief description of this source"
                    className="w-full px-2 py-1 text-sm border border-neutral-300 rounded focus:outline-none focus:ring-1 focus:ring-primary-500"
                    rows={2}
                  />
                </div>
                
                <div className="mt-2">
                  <label className="block text-xs font-medium text-neutral-600 mb-1">
                    Reliability Score: {source.reliability}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={source.reliability}
                    onChange={(e) => updateEvidenceSource(index, 'reliability', parseInt(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-neutral-500 mt-1">
                    <span>Low</span>
                    <span>High</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {errors.sources && (
            <p className="text-red-600 text-sm mt-1">{errors.sources}</p>
          )}
        </div>

        {/* Evidence Summary */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            Evidence Summary *
          </label>
          <textarea
            value={formData.evidence.summary}
            onChange={(e) => handleChange('evidence.summary', e.target.value)}
            placeholder="Summarize your evidence and reasoning..."
            className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            rows={4}
          />
          {errors.evidenceSummary && (
            <p className="text-red-600 text-sm mt-1">{errors.evidenceSummary}</p>
          )}
        </div>

        {/* Conclusion and Confidence */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Conclusion *
            </label>
            <select
              value={formData.evidence.conclusion}
              onChange={(e) => handleChange('evidence.conclusion', e.target.value)}
              className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="true">True</option>
              <option value="false">False</option>
              <option value="misleading">Misleading</option>
              <option value="unverified">Unverified</option>
              <option value="partially_true">Partially True</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Confidence Level *
            </label>
            <div className="flex items-center space-x-2">
              {[1, 2, 3, 4, 5].map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => handleChange('evidence.confidence', level)}
                  className={`p-2 rounded-full transition-colors ${
                    formData.evidence.confidence === level
                      ? 'bg-primary-100 text-primary-700'
                      : 'bg-neutral-100 text-neutral-400 hover:bg-neutral-200'
                  }`}
                  title={`Level ${level}`}
                >
                  {level === 1 && <HelpCircle className="w-4 h-4" />}
                  {level === 2 && <AlertCircle className="w-4 h-4" />}
                  {level === 3 && <HelpCircle className="w-4 h-4" />}
                  {level === 4 && <CheckCircle className="w-4 h-4" />}
                  {level === 5 && <CheckCircle className="w-4 h-4" />}
                </button>
              ))}
            </div>
            <p className="text-xs text-neutral-500 mt-1">
              {formData.evidence.confidence === 1 && 'Very Uncertain'}
              {formData.evidence.confidence === 2 && 'Uncertain'}
              {formData.evidence.confidence === 3 && 'Neutral'}
              {formData.evidence.confidence === 4 && 'Confident'}
              {formData.evidence.confidence === 5 && 'Very Confident'}
            </p>
          </div>
        </div>

        {/* Preview Toggle */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setShowPreview(!showPreview)}
            className="flex items-center space-x-2 text-neutral-600 hover:text-neutral-800 transition-colors"
          >
            {showPreview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{showPreview ? 'Hide Preview' : 'Show Preview'}</span>
          </button>
        </div>

        {/* Preview */}
        {showPreview && (
          <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-4">
            <h4 className="font-medium text-neutral-900 mb-3">Annotation Preview</h4>
            <div className="space-y-3 text-sm">
              <div>
                <span className="font-medium">Type:</span> {formData.type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </div>
              <div>
                <span className="font-medium">Claim:</span> {formData.claim.text || 'Not provided'}
              </div>
              <div>
                <span className="font-medium">Evidence Sources:</span> {formData.evidence.sources.length}
              </div>
              <div>
                <span className="font-medium">Conclusion:</span> {formData.evidence.conclusion.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </div>
              <div>
                <span className="font-medium">Confidence:</span> {formData.evidence.confidence}/5
              </div>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-neutral-700 bg-neutral-100 hover:bg-neutral-200 rounded-md transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="px-6 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? 'Creating...' : 'Create Annotation'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default AnnotationForm
