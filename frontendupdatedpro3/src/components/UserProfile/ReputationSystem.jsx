import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { 
  Trophy, 
  Star, 
  TrendingUp, 
  Award, 
  Target, 
  Zap,
  CheckCircle,
  AlertCircle,
  Clock,
  Users,
  FileText,
  MessageSquare,
  ThumbsUp,
  Flag
} from 'lucide-react'

const ReputationSystem = ({ userId, className = '' }) => {
  const user = useSelector(state => state.auth.user)
  const [selectedPeriod, setSelectedPeriod] = useState('all') // 'week', 'month', 'year', 'all'
  const [selectedCategory, setSelectedCategory] = useState('all') // 'articles', 'annotations', 'votes', 'all'
  
        // Sample reputation data
      const reputationData = {
    currentPoints: 1250,
    totalPoints: 3420,
    level: 'Expert',
    rank: 15,
    badges: [
      { name: 'Fact Checker', icon: CheckCircle, color: 'text-green-600', bgColor: 'bg-green-100' },
      { name: 'Top Contributor', icon: Star, color: 'text-yellow-600', bgColor: 'bg-yellow-100' },
      { name: 'Community Leader', icon: Users, color: 'text-blue-600', bgColor: 'bg-blue-100' },
      { name: 'Quality Reviewer', icon: Award, color: 'text-purple-600', bgColor: 'bg-purple-100' }
    ],
    statistics: {
      articlesSubmitted: 45,
      annotationsCreated: 128,
      votesCast: 567,
      factChecksCompleted: 89,
      helpfulVotes: 234,
      flagsRaised: 12
    },
    recentActivity: [
      { type: 'article', action: 'submitted', title: 'AI Breakthrough in Medical Diagnosis', points: 25, date: '2 hours ago' },
      { type: 'annotation', action: 'created', title: 'Fact-check on economic data', points: 15, date: '5 hours ago' },
      { type: 'vote', action: 'cast', title: 'Voted on climate change article', points: 5, date: '1 day ago' },
      { type: 'factCheck', action: 'completed', title: 'Verified scientific claim', points: 30, date: '2 days ago' }
    ],
    reputationHistory: [
      { date: '2025-01-01', points: 1200, change: 0 },
      { date: '2025-01-08', points: 1250, change: 50 },
      { date: '2025-01-15', points: 1280, change: 30 },
      { date: '2025-01-22', points: 1250, change: -30 },
      { date: '2025-01-29', points: 1250, change: 0 }
    ]
  }

  // Calculate reputation level
  const getReputationLevel = (points) => {
    if (points >= 5000) return { name: 'Legend', color: 'text-purple-600', bgColor: 'bg-purple-100' }
    if (points >= 2500) return { name: 'Master', color: 'text-red-600', bgColor: 'bg-red-100' }
    if (points >= 1000) return { name: 'Expert', color: 'text-blue-600', bgColor: 'bg-blue-100' }
    if (points >= 500) return { name: 'Advanced', color: 'text-green-600', bgColor: 'bg-green-100' }
    if (points >= 100) return { name: 'Intermediate', color: 'text-yellow-600', bgColor: 'bg-yellow-100' }
    return { name: 'Beginner', color: 'text-neutral-600', bgColor: 'bg-neutral-100' }
  }

  // Calculate next level progress
  const getNextLevelProgress = (points) => {
    const levels = [100, 500, 1000, 2500, 5000]
    const currentLevel = levels.find(level => points < level) || 5000
    const previousLevel = levels[levels.indexOf(currentLevel) - 1] || 0
    const progress = ((points - previousLevel) / (currentLevel - previousLevel)) * 100
    return { currentLevel, progress: Math.min(100, Math.max(0, progress)) }
  }

  // Get activity icon
  const getActivityIcon = (type) => {
    switch (type) {
      case 'article': return FileText
      case 'annotation': return MessageSquare
      case 'vote': return ThumbsUp
      case 'factCheck': return CheckCircle
      default: return Clock
    }
  }

  // Get activity color
  const getActivityColor = (type) => {
    switch (type) {
      case 'article': return 'text-blue-600'
      case 'annotation': return 'text-green-600'
      case 'vote': return 'text-yellow-600'
      case 'factCheck': return 'text-purple-600'
      default: return 'text-neutral-600'
    }
  }

  const currentLevel = getReputationLevel(reputationData.currentPoints)
  const nextLevel = getNextLevelProgress(reputationData.currentPoints)

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Reputation Overview */}
      <div className="bg-white border border-neutral-200 rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-neutral-900">Reputation Overview</h3>
          <div className="flex items-center space-x-2">
            <Trophy className="w-5 h-5 text-yellow-500" />
            <span className="text-sm text-neutral-600">Rank #{reputationData.rank}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Current Points */}
          <div className="text-center">
            <div className="text-3xl font-bold text-neutral-900 mb-2">
              {reputationData.currentPoints.toLocaleString()}
            </div>
            <div className="text-sm text-neutral-600">Current Points</div>
          </div>

          {/* Reputation Level */}
          <div className="text-center">
            <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${currentLevel.bgColor} ${currentLevel.color} mb-2`}>
              <Star className="w-4 h-4 mr-1" />
              {currentLevel.name}
            </div>
            <div className="text-sm text-neutral-600">Reputation Level</div>
          </div>

          {/* Total Points */}
          <div className="text-center">
            <div className="text-3xl font-bold text-neutral-900 mb-2">
              {reputationData.totalPoints.toLocaleString()}
            </div>
            <div className="text-sm text-neutral-600">Total Points Earned</div>
          </div>
        </div>

        {/* Level Progress */}
        <div className="mt-6">
          <div className="flex items-center justify-between text-sm text-neutral-600 mb-2">
            <span>Progress to {nextLevel.currentLevel.toLocaleString()} points</span>
            <span>{Math.round(nextLevel.progress)}%</span>
          </div>
          <div className="w-full bg-neutral-200 rounded-full h-2">
            <div 
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${nextLevel.progress}%` }}
            ></div>
          </div>
          <div className="text-xs text-neutral-500 mt-1">
            {nextLevel.currentLevel - reputationData.currentPoints} more points needed
          </div>
        </div>
      </div>

      {/* Badges */}
      <div className="bg-white border border-neutral-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-neutral-900 mb-4">Badges & Achievements</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {reputationData.badges.map((badge, index) => (
            <div key={index} className="text-center">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${badge.bgColor} mb-3`}>
                <badge.icon className={`w-8 h-8 ${badge.color}`} />
              </div>
              <div className="text-sm font-medium text-neutral-900">{badge.name}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Statistics */}
      <div className="bg-white border border-neutral-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-neutral-900 mb-4">Contribution Statistics</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">
              {reputationData.statistics.articlesSubmitted}
            </div>
            <div className="text-sm text-neutral-600">Articles Submitted</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">
              {reputationData.statistics.annotationsCreated}
            </div>
            <div className="text-sm text-neutral-600">Annotations Created</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-600 mb-1">
              {reputationData.statistics.votesCast}
            </div>
            <div className="text-sm text-neutral-600">Votes Cast</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600 mb-1">
              {reputationData.statistics.factChecksCompleted}
            </div>
            <div className="text-sm text-neutral-600">Fact Checks</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">
              {reputationData.statistics.helpfulVotes}
            </div>
            <div className="text-sm text-neutral-600">Helpful Votes</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600 mb-1">
              {reputationData.statistics.flagsRaised}
            </div>
            <div className="text-sm text-neutral-600">Flags Raised</div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white border border-neutral-200 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-neutral-900">Recent Activity</h3>
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-1 text-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="year">This Year</option>
            <option value="all">All Time</option>
          </select>
        </div>

        <div className="space-y-3">
          {reputationData.recentActivity.map((activity, index) => {
            const ActivityIcon = getActivityIcon(activity.type)
            const activityColor = getActivityColor(activity.type)
            
            return (
              <div key={index} className="flex items-center space-x-3 p-3 bg-neutral-50 rounded-lg">
                <div className={`p-2 rounded-full bg-white ${activityColor}`}>
                  <ActivityIcon className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <div className="text-sm text-neutral-900">
                    <span className="font-medium">{activity.action}</span> {activity.title}
                  </div>
                  <div className="text-xs text-neutral-500">{activity.date}</div>
                </div>
                <div className="flex items-center space-x-1 text-green-600">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm font-medium">+{activity.points}</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Reputation History Chart */}
      <div className="bg-white border border-neutral-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-neutral-900 mb-4">Reputation History</h3>
        <div className="h-64 flex items-end justify-between space-x-2">
          {reputationData.reputationHistory.map((entry, index) => {
            const maxPoints = Math.max(...reputationData.reputationHistory.map(e => e.points))
            const height = (entry.points / maxPoints) * 100
            const isPositive = entry.change > 0
            const isNegative = entry.change < 0
            
            return (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div className="relative">
                  <div 
                    className={`w-full rounded-t transition-all duration-300 ${
                      isPositive ? 'bg-green-500' : isNegative ? 'bg-red-500' : 'bg-neutral-400'
                    }`}
                    style={{ height: `${height}%` }}
                  ></div>
                  {entry.change !== 0 && (
                    <div className={`absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-medium ${
                      isPositive ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {isPositive ? '+' : ''}{entry.change}
                    </div>
                  )}
                </div>
                <div className="text-xs text-neutral-500 mt-2 text-center">
                  {new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </div>
              </div>
            )
          })}
        </div>
        <div className="text-center text-sm text-neutral-500 mt-4">
          Reputation points over time
        </div>
      </div>

      {/* Reputation Tips */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-3">How to Earn Reputation Points</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-800">
          <div className="flex items-start space-x-2">
            <CheckCircle className="w-4 h-4 mt-0.5 text-blue-600" />
            <span>Submit quality articles: +25 points</span>
          </div>
          <div className="flex items-start space-x-2">
            <CheckCircle className="w-4 h-4 mt-0.5 text-blue-600" />
            <span>Create fact-check annotations: +15 points</span>
          </div>
          <div className="flex items-start space-x-2">
            <CheckCircle className="w-4 h-4 mt-0.5 text-blue-600" />
            <span>Vote on content: +5 points</span>
          </div>
          <div className="flex items-start space-x-2">
            <CheckCircle className="w-4 h-4 mt-0.5 text-blue-600" />
            <span>Complete fact-checks: +30 points</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReputationSystem
