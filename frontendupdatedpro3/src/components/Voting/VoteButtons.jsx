import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { 
  createVote, 
  updateVote, 
  deleteVote,
  selectUserVote,
  selectVoteStats
} from '../../store/slices/votesSlice'
import { 
  ThumbsUp, 
  ThumbsDown, 
  CheckCircle, 
  XCircle,
  AlertCircle,
  HelpCircle
} from 'lucide-react'

const VoteButtons = ({ 
  targetId, 
  targetType, // 'article' or 'annotation'
  onVoteChange,
  showCredibility = false, // For annotation credibility voting
  className = ''
}) => {
  const dispatch = useDispatch()
  const user = useSelector(state => state.auth.user)
  const userVote = useSelector(state => selectUserVote(state, targetId, targetType))
  const voteStats = useSelector(state => selectVoteStats(state, targetId, targetType))
  const isLoading = useSelector(state => state.votes.isLoading)
  
  const [localVote, setLocalVote] = useState(userVote)
  const [localStats, setLocalStats] = useState(voteStats)

  // Update local state when Redux state changes
  useEffect(() => {
    setLocalVote(userVote)
  }, [userVote])

  useEffect(() => {
    setLocalStats(voteStats)
  }, [voteStats])

  // Handle vote submission
  const handleVote = async (voteType) => {
    if (!user) {
      // Show login prompt or redirect
      return
    }

    try {
      let result
      
      if (!localVote) {
        // Create new vote
        result = await dispatch(createVote({
          targetId,
          targetType,
          voteType
        })).unwrap()
        
        setLocalVote(voteType)
        updateLocalStats(voteType, 1)
      } else if (localVote === voteType) {
        // Remove vote (toggle off)
        result = await dispatch(deleteVote({
          targetId,
          targetType
        })).unwrap()
        
        setLocalVote(null)
        updateLocalStats(voteType, -1)
      } else {
        // Change vote type
        result = await dispatch(updateVote({
          targetId,
          targetType,
          voteType
        })).unwrap()
        
        // Remove old vote count and add new vote count
        updateLocalStats(localVote, -1)
        updateLocalStats(voteType, 1)
        setLocalVote(voteType)
      }

      // Notify parent component
      if (onVoteChange) {
        onVoteChange(result)
      }
    } catch (error) {
      console.error('Vote failed:', error)
      // Revert local state on error
      setLocalVote(userVote)
      setLocalStats(voteStats)
    }
  }

  // Update local vote statistics optimistically
  const updateLocalStats = (voteType, change) => {
    setLocalStats(prev => {
      if (!prev) return prev
      
      const newStats = { ...prev }
      
      if (targetType === 'article') {
        if (voteType === 'upvote') {
          newStats.upvotes = Math.max(0, (newStats.upvotes || 0) + change)
        } else if (voteType === 'downvote') {
          newStats.downvotes = Math.max(0, (newStats.downvotes || 0) + change)
        }
        newStats.totalVotes = Math.max(0, (newStats.totalVotes || 0) + change)
      } else if (targetType === 'annotation') {
        if (voteType === 'credible') {
          newStats.credibleVotes = Math.max(0, (newStats.credibleVotes || 0) + change)
        } else if (voteType === 'notCredible') {
          newStats.notCredibleVotes = Math.max(0, (newStats.notCredibleVotes || 0) + change)
        }
        newStats.totalVotes = Math.max(0, (newStats.totalVotes || 0) + change)
      }
      
      return newStats
    })
  }

  // Get vote ratio for articles
  const getVoteRatio = () => {
    if (!localStats || localStats.totalVotes === 0) return 0
    return Math.round((localStats.upvotes / localStats.totalVotes) * 100)
  }

  // Get credibility score for annotations
  const getCredibilityScore = () => {
    if (!localStats || localStats.totalVotes === 0) return 0
    return Math.round((localStats.credibleVotes / localStats.totalVotes) * 100)
  }

  // Get credibility status
  const getCredibilityStatus = (score) => {
    if (score >= 80) return { text: 'Highly Credible', color: 'text-green-600', icon: CheckCircle }
    if (score >= 60) return { text: 'Credible', color: 'text-green-500', icon: CheckCircle }
    if (score >= 40) return { text: 'Mixed', color: 'text-yellow-600', icon: HelpCircle }
    if (score >= 20) return { text: 'Questionable', color: 'text-orange-600', icon: AlertCircle }
    return { text: 'Not Credible', color: 'text-red-600', icon: XCircle }
  }

  if (!user) {
    return (
      <div className={`text-center text-neutral-500 text-sm ${className}`}>
        <p>Please log in to vote</p>
      </div>
    )
  }

  if (targetType === 'article') {
    return (
      <div className={`flex items-center space-x-4 ${className}`}>
        {/* Upvote Button */}
        <button
          onClick={() => handleVote('upvote')}
          disabled={isLoading}
          className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
            localVote === 'upvote'
              ? 'bg-green-100 text-green-700 border border-green-200'
              : 'bg-neutral-100 text-neutral-600 hover:bg-green-50 hover:text-green-600 hover:border-green-200'
          } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <ThumbsUp className={`w-4 h-4 ${localVote === 'upvote' ? 'fill-current' : ''}`} />
          <span className="font-medium">{localStats?.upvotes || 0}</span>
        </button>

        {/* Vote Ratio Display */}
        <div className="text-center">
          <div className="text-lg font-bold text-neutral-900">
            {getVoteRatio()}%
          </div>
          <div className="text-xs text-neutral-500">
            {localStats?.totalVotes || 0} votes
          </div>
        </div>

        {/* Downvote Button */}
        <button
          onClick={() => handleVote('downvote')}
          disabled={isLoading}
          className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
            localVote === 'downvote'
              ? 'bg-red-100 text-red-700 border border-red-200'
              : 'bg-neutral-100 text-neutral-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200'
          } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <ThumbsDown className={`w-4 h-4 ${localVote === 'downvote' ? 'fill-current' : ''}`} />
          <span className="font-medium">{localStats?.downvotes || 0}</span>
        </button>
      </div>
    )
  }

  if (targetType === 'annotation') {
    const credibilityScore = getCredibilityScore()
    const credibilityStatus = getCredibilityStatus(credibilityScore)
    const StatusIcon = credibilityStatus.icon

    return (
      <div className={`space-y-3 ${className}`}>
        {/* Credibility Score Display */}
        <div className="text-center p-3 bg-neutral-50 rounded-lg border border-neutral-200">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <StatusIcon className={`w-5 h-5 ${credibilityStatus.color}`} />
            <span className={`font-semibold ${credibilityStatus.color}`}>
              {credibilityStatus.text}
            </span>
          </div>
          <div className="text-2xl font-bold text-neutral-900">
            {credibilityScore}%
          </div>
          <div className="text-sm text-neutral-500">
            Credibility Score
          </div>
        </div>

        {/* Credibility Vote Buttons */}
        <div className="flex items-center justify-center space-x-3">
          {/* Credible Button */}
          <button
            onClick={() => handleVote('credible')}
            disabled={isLoading}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              localVote === 'credible'
                ? 'bg-green-100 text-green-700 border border-green-200'
                : 'bg-neutral-100 text-neutral-600 hover:bg-green-50 hover:text-green-600 hover:border-green-200'
            } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <CheckCircle className={`w-4 h-4 ${localVote === 'credible' ? 'fill-current' : ''}`} />
            <span className="font-medium">Credible</span>
            <span className="text-sm">({localStats?.credibleVotes || 0})</span>
          </button>

          {/* Not Credible Button */}
          <button
            onClick={() => handleVote('notCredible')}
            disabled={isLoading}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              localVote === 'notCredible'
                ? 'bg-red-100 text-red-700 border border-red-200'
                : 'bg-neutral-100 text-neutral-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200'
            } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <XCircle className={`w-4 h-4 ${localVote === 'notCredible' ? 'fill-current' : ''}`} />
            <span className="font-medium">Not Credible</span>
            <span className="text-sm">({localStats?.notCredibleVotes || 0})</span>
          </button>
        </div>

        {/* Total Votes */}
        <div className="text-center text-sm text-neutral-500">
          {localStats?.totalVotes || 0} total credibility votes
        </div>
      </div>
    )
  }

  return null
}

export default VoteButtons
