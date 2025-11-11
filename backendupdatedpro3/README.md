# News Aggregator Backend

A robust Node.js backend for the Decentralized & Community-Driven News Aggregator/Fact-Checker Platform.

## 🚀 Features

- **Authentication & Authorization**: JWT-based secure authentication with role-based access control
- **Article Management**: Submit, moderate, and manage news articles
- **Fact-Checking System**: Annotations with evidence and credibility scoring
- **Voting System**: Upvote/downvote articles and annotations
- **Source Reliability**: Track and score news source reliability
- **Real-time Notifications**: Socket.IO integration for live updates
- **Subscription Management**: User preferences and topic subscriptions
- **Admin Dashboard**: Comprehensive moderation and analytics tools
- **Rate Limiting**: API protection against abuse
- **Security**: Helmet, CORS, input validation, and sanitization

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT + bcryptjs
- **Real-time**: Socket.IO
- **Validation**: express-validator
- **Security**: Helmet, CORS, rate limiting
- **Testing**: Jest + Supertest

## 📁 Project Structure

```
backend/
├── config/
│   └── db.js              # Database connection
├── middleware/
│   ├── auth.js            # Authentication middleware
│   └── error.js           # Error handling middleware
├── models/
│   ├── User.js            # User model
│   ├── Article.js         # Article model
│   ├── Annotation.js      # Annotation model
│   ├── Vote.js            # Vote model
│   ├── Source.js          # Source model
│   ├── Subscription.js    # Subscription model
│   └── Notification.js    # Notification model
├── routes/
│   ├── index.js           # Main routes index
│   ├── auth.js            # Authentication routes
│   ├── articles.js        # Article routes
│   ├── annotations.js     # Annotation routes
│   ├── votes.js           # Vote routes
│   ├── sources.js         # Source routes
│   ├── subscriptions.js   # Subscription routes
│   ├── notifications.js   # Notification routes
│   └── admin.js           # Admin routes
├── scripts/
│   └── seed.js            # Database seeding
├── server.js              # Main server file
├── package.json           # Dependencies
└── .env                   # Environment variables
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd news-aggregator/backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the backend directory:
   ```env
   # Server Configuration
   PORT=5000
   NODE_ENV=development
   
   # MongoDB Configuration
   MONGODB_URI=mongodb://localhost:27017/news_aggregator
   
   # JWT Configuration
   JWT_SECRET=your_jwt_secret_key_here
   JWT_EXPIRE=7d
   
   # Rate Limiting
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=100
   
   # Security
   COOKIE_SECRET=your_cookie_secret_here
   
   # Frontend URL (for CORS)
   FRONTEND_URL=http://localhost:3000
   ```

4. **Start the server**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

5. **Database Setup** (Optional)
   ```bash
   npm run seed
   ```

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api/v1
```

### Authentication Endpoints
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `POST /auth/logout` - User logout
- `GET /auth/me` - Get current user profile
- `PUT /auth/me` - Update user profile

### Article Endpoints
- `GET /articles` - Get all articles (with filtering, sorting, pagination)
- `POST /articles` - Submit new article
- `GET /articles/:id` - Get article by ID
- `PUT /articles/:id` - Update article
- `DELETE /articles/:id` - Delete article
- `POST /articles/:id/vote` - Vote on article

### Annotation Endpoints
- `GET /annotations/article/:articleId` - Get annotations for article
- `POST /annotations` - Create new annotation
- `GET /annotations/:id` - Get annotation by ID
- `PUT /annotations/:id` - Update annotation
- `POST /annotations/:id/vote` - Vote on annotation credibility

### Admin Endpoints
- `GET /admin/dashboard` - Get admin dashboard statistics
- `GET /admin/users` - Get all users with pagination
- `PUT /admin/articles/:id/approve` - Approve article
- `PUT /admin/articles/:id/reject` - Reject article
- `GET /admin/moderation` - Get moderation queue

### Complete API Documentation
Visit `/api/v1/docs` for full API documentation with examples.

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 📊 Database Models

### User Model
- Authentication (username, email, password)
- Profile information (firstName, lastName, bio, avatar)
- Role-based access control (user, moderator, admin)
- Reputation system with points and levels
- Account status and verification

### Article Model
- Content (title, summary, content, URL)
- Metadata (category, tags, source, author)
- Moderation status (pending, approved, rejected)
- Statistics (views, votes, annotations)
- Fact-check score calculation

### Annotation Model
- Fact-checking details (claim, evidence, conclusion)
- Credibility scoring system
- Highlighted text with offsets
- Moderation workflow
- Reply system for discussions

### Source Model
- Source information (name, domain, URL, description)
- Reliability scoring factors
- Verification status
- Statistics and performance metrics

## 🔌 Socket.IO Events

### Client to Server
- `join_topic` - Join topic-specific room
- `join_article` - Join article-specific room
- `typing_start/typing_stop` - Typing indicators
- `vote_cast` - Real-time voting updates

### Server to Client
- `new_article` - New article notifications
- `annotation_created` - New annotation alerts
- `vote_updated` - Real-time vote updates
- `user_typing` - Typing indicators

## 🚀 Deployment

### Environment Variables
Set the following environment variables for production:

```env
NODE_ENV=production
MONGODB_URI_PROD=your_production_mongodb_uri
JWT_SECRET=your_secure_jwt_secret
COOKIE_SECRET=your_secure_cookie_secret
FRONTEND_URL=your_frontend_url
```

### Deployment Platforms
- **Render**: Easy deployment with automatic scaling
- **AWS**: EC2, ECS, or Lambda deployment
- **Heroku**: Simple deployment with add-ons
- **DigitalOcean**: App Platform or Droplets

## 🔒 Security Features

- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing
- **Rate Limiting**: API abuse protection
- **Input Validation**: Request data sanitization
- **JWT Security**: Secure token handling
- **Password Hashing**: bcryptjs with configurable rounds

## 📈 Performance

- **Compression**: Gzip compression for responses
- **Database Indexing**: Optimized MongoDB queries
- **Connection Pooling**: Efficient database connections
- **Caching**: Ready for Redis integration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the API documentation at `/api/v1/docs`
- Review the test files for usage examples

## 🔮 Future Enhancements

- **Redis Caching**: Improve response times
- **Email Notifications**: SMTP integration
- **File Uploads**: Image and document handling
- **Search Engine**: Full-text search capabilities
- **Analytics Dashboard**: Advanced metrics and insights
- **Web Push Notifications**: Browser push notifications
- **API Rate Limiting**: Per-user rate limiting
- **Webhook System**: External integrations
