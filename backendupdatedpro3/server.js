const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');
const { createServer } = require('http');
const { Server } = require('socket.io');
require('dotenv').config();

// Import database connection
const connectDB = require('./config/db');

// Import routes
const routes = require('./routes');

// Import middleware
const { errorHandler, notFound } = require('./middleware/error');

// Import Socket.IO authentication middleware
const { authenticateSocket } = require('./middleware/auth');

// Create Express app
const app = express();
const server = createServer(app);

// Initialize Socket.IO
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || `http://localhost:${process.env.FRONTEND_PORT || 3000}`,
    methods: ['GET', 'POST'],
    credentials: true
  }
});

// Connect to MongoDB
connectDB();

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));

// Compression middleware
app.use(compression());

// CORS middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || `http://localhost:${process.env.FRONTEND_PORT || 3000}`,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100, // limit each IP to 100 requests per windowMs
  message: {
    status: 'error',
    message: 'Too many requests from this IP, please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/', limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Cookie parser middleware
app.use(cookieParser(process.env.COOKIE_SECRET || 'your_cookie_secret_here'));

// Logging middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'News Aggregator Backend is running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

// API routes
app.use('/api', routes);

// Socket.IO authentication middleware
io.use(authenticateSocket);

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.userId} (${socket.username})`);

  // Join user to their personal room for notifications
  socket.join(`user_${socket.userId}`);

  // Handle user joining topic-specific rooms
  socket.on('join_topic', (topic) => {
    socket.join(`topic_${topic}`);
    console.log(`User ${socket.username} joined topic: ${topic}`);
  });

  // Handle user leaving topic-specific rooms
  socket.on('leave_topic', (topic) => {
    socket.leave(`topic_${topic}`);
    console.log(`User ${socket.username} left topic: ${topic}`);
  });

  // Handle user joining source-specific rooms
  socket.on('join_source', (sourceId) => {
    socket.join(`source_${sourceId}`);
    console.log(`User ${socket.username} joined source: ${sourceId}`);
  });

  // Handle user leaving source-specific rooms
  socket.on('leave_source', (sourceId) => {
    socket.leave(`source_${sourceId}`);
    console.log(`User ${socket.username} left source: ${sourceId}`);
  });

  // Handle user joining article-specific rooms
  socket.on('join_article', (articleId) => {
    socket.join(`article_${articleId}`);
    console.log(`User ${socket.username} joined article: ${articleId}`);
  });

  // Handle user leaving article-specific rooms
  socket.on('leave_article', (articleId) => {
    socket.leave(`article_${articleId}`);
    console.log(`User ${socket.username} left article: ${articleId}`);
  });

  // Handle user typing in article comments/annotations
  socket.on('typing_start', (data) => {
    socket.to(`article_${data.articleId}`).emit('user_typing', {
      userId: socket.userId,
      username: socket.username,
      articleId: data.articleId
    });
  });

  socket.on('typing_stop', (data) => {
    socket.to(`article_${data.articleId}`).emit('user_stopped_typing', {
      userId: socket.userId,
      username: socket.username,
      articleId: data.articleId
    });
  });

  // Handle real-time voting updates
  socket.on('vote_cast', (data) => {
    // Broadcast vote to all users viewing the same content
    const room = data.targetType === 'article' ? `article_${data.targetId}` : `annotation_${data.targetId}`;
    socket.to(room).emit('vote_updated', {
      targetId: data.targetId,
      targetType: data.targetType,
      voteType: data.voteType,
      userId: socket.userId,
      username: socket.username,
      timestamp: new Date()
    });
  });

  // Handle real-time annotation updates
  socket.on('annotation_added', (data) => {
    // Broadcast new annotation to all users viewing the article
    socket.to(`article_${data.articleId}`).emit('annotation_created', {
      annotation: data.annotation,
      userId: socket.userId,
      username: socket.username,
      timestamp: new Date()
    });
  });

  // Handle real-time article submission
  socket.on('article_submitted', (data) => {
    // Broadcast new article to users subscribed to relevant topics
    if (data.categories && data.categories.length > 0) {
      data.categories.forEach(category => {
        socket.to(`topic_${category}`).emit('new_article', {
          article: data.article,
          userId: socket.userId,
          username: socket.username,
          timestamp: new Date()
        });
      });
    }
  });

  // Handle user disconnection
  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.userId} (${socket.username})`);
  });
});

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

// Graceful shutdown handling
process.on('SIGTERM', () => {
  console.log('SIGTERM received. Shutting down gracefully...');
  server.close(() => {
    console.log('Process terminated');
    mongoose.connection.close(false, () => {
      console.log('MongoDB connection closed');
      process.exit(0);
    });
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT received. Shutting down gracefully...');
  server.close(() => {
    console.log('Process terminated');
    mongoose.connection.close(false, () => {
      console.log('MongoDB connection closed');
      process.exit(0);
    });
  });
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`);
  console.log('Unhandled Promise Rejection:', err);
  // Close server & exit process
  server.close(() => {
    process.exit(1);
  });
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.log(`Error: ${err.message}`);
  console.log('Uncaught Exception:', err);
  // Close server & exit process
  server.close(() => {
    process.exit(1);
  });
});

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 News Aggregator Backend running on port ${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 API Base URL: http://localhost:${PORT}/api`);
  console.log(`📚 API Documentation: http://localhost:${PORT}/api/v1/docs`);
  console.log(`💚 Health Check: http://localhost:${PORT}/health`);
  console.log(`🔌 Socket.IO: WebSocket server initialized`);
});

module.exports = { app, server, io };
