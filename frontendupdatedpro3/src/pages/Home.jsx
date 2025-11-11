import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { fetchTrendingArticles } from '../store/slices/articlesSlice'
import { selectTrendingArticles, selectArticlesLoading } from '../store/slices/articlesSlice'
import { 
  ArrowRight, 
  CheckCircle, 
  Users, 
  Shield, 
  TrendingUp,
  Globe,
  Search,
  FileText,
  Award,
  Zap
} from 'lucide-react'

const Home = () => {
  const dispatch = useDispatch()
  const trendingArticles = useSelector(selectTrendingArticles)
  const trendingList = Array.isArray(trendingArticles) ? trendingArticles : []
  const isLoading = useSelector(selectArticlesLoading)

  useEffect(() => {
    dispatch(fetchTrendingArticles({ limit: 6 }))
  }, [dispatch])

  const features = [
    {
      icon: CheckCircle,
      title: 'Community Fact-Checking',
      description: 'Join a global community of truth-seekers verifying news and claims with evidence-based annotations.'
    },
    {
      icon: Users,
      title: 'Reputation System',
      description: 'Build your credibility through quality contributions and earn reputation points in the community.'
    },
    {
      icon: Shield,
      title: 'Source Reliability',
      description: 'Access comprehensive reliability scores for news sources based on community verification.'
    },
    {
      icon: TrendingUp,
      title: 'Real-time Updates',
      description: 'Get instant notifications about breaking news and important fact-checks in your areas of interest.'
    },
    {
      icon: Globe,
      title: 'Global Coverage',
      description: 'Access news from around the world with multi-language support and diverse perspectives.'
    },
    {
      icon: Search,
      title: 'Advanced Search',
      description: 'Find specific information quickly with our powerful search and filtering capabilities.'
    }
  ]

  const stats = [
    { label: 'Active Users', value: '10K+', icon: Users },
    { label: 'Articles Verified', value: '50K+', icon: FileText },
    { label: 'Sources Rated', value: '1K+', icon: Shield },
    { label: 'Fact-Checks', value: '100K+', icon: CheckCircle }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="heading-responsive mb-6 max-w-4xl mx-auto">
            Decentralized News Verification for a 
            <span className="text-primary-200"> Truthful World</span>
          </h1>
          <p className="text-responsive text-primary-100 mb-8 max-w-3xl mx-auto">
            Join our community-driven platform where users submit, verify, and fact-check news articles. 
            Build reputation through quality contributions and help create a more informed society.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/news" className="btn bg-white text-primary-700 hover:bg-primary-50 px-8 py-3 text-lg">
              Explore News
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link to="/register" className="btn btn-outline border-white text-white hover:bg-white hover:text-primary-700 px-8 py-3 text-lg">
              Join Community
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-responsive mb-4">
              Why Choose NewsAggregator?
            </h2>
            <p className="text-responsive text-neutral-600 max-w-3xl mx-auto">
              Our platform combines cutting-edge technology with human intelligence to create 
              the most reliable news verification system available.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="card text-center group hover:scale-105 transition-transform duration-200">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-200 transition-colors">
                    <Icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-neutral-900">
                    {feature.title}
                  </h3>
                  <p className="text-neutral-600">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-neutral-50">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <div className="text-3xl font-bold text-neutral-900 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-neutral-600">
                    {stat.label}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Trending Articles Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-8">
            <h2 className="heading-responsive">
              Trending Articles
            </h2>
            <Link to="/news" className="btn btn-outline">
              View All
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="card animate-pulse">
                  <div className="skeleton h-48 w-full mb-4"></div>
                  <div className="skeleton h-4 w-3/4 mb-2"></div>
                  <div className="skeleton h-4 w-1/2 mb-4"></div>
                  <div className="skeleton h-3 w-full mb-2"></div>
                  <div className="skeleton h-3 w-2/3"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trendingList.slice(0, 6).map((article) => (
                <article key={article._id} className="card-hover group">
                  <div className="aspect-video bg-neutral-100 rounded-lg mb-4 overflow-hidden">
                    {article.imageUrl ? (
                      <img 
                        src={article.imageUrl} 
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                        <FileText className="w-12 h-12 text-primary-400" />
                      </div>
                    )}
                  </div>
                  
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="badge badge-primary">
                        {article.category}
                      </span>
                      {article.source?.verified && (
                        <Award className="w-4 h-4 text-success-500" title="Verified Source" />
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-neutral-900 mb-2 line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-neutral-600 text-sm line-clamp-2">
                      {article.summary}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-neutral-500">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>{article.author?.username || 'Anonymous'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4" />
                      <span>{article.statistics?.views || 0} views</span>
                    </div>
                  </div>
                  
                  <Link 
                    to={`/articles/${article._id}`}
                    className="absolute inset-0"
                    aria-label={`Read article: ${article.title}`}
                  />
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-700 to-primary-800 text-white">
        <div className="container-custom text-center">
          <h2 className="heading-responsive mb-6">
            Ready to Join the Truth Revolution?
          </h2>
          <p className="text-responsive text-primary-100 mb-8 max-w-2xl mx-auto">
            Start contributing to a more informed world. Submit articles, fact-check claims, 
            and build your reputation in our community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="btn bg-white text-primary-700 hover:bg-primary-50 px-8 py-3 text-lg">
              Get Started Today
            </Link>
            <Link to="/how-it-works" className="btn btn-outline border-white text-white hover:bg-white hover:text-primary-700 px-8 py-3 text-lg">
              Learn How It Works
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
