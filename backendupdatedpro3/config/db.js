const mongoose = require('mongoose');

const connectDB = async () => {
  const isProduction = (process.env.NODE_ENV || 'development') === 'production'
  const mongoUri = (isProduction ? process.env.MONGODB_URI_PROD : process.env.MONGODB_URI)
    || 'mongodb://localhost:27017/news_aggregator'

  const maxRetries = parseInt(process.env.MONGO_MAX_RETRIES || '10', 10)
  const baseDelayMs = parseInt(process.env.MONGO_RETRY_DELAY_MS || '1000', 10)

  for (let attempt = 1; attempt <= maxRetries; attempt += 1) {
    try {
      const conn = await mongoose.connect(mongoUri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      })

      console.log(`MongoDB Connected: ${conn.connection.host}`)

      // Handle connection events
      mongoose.connection.on('error', (err) => {
        console.error('MongoDB connection error:', err)
      })

      mongoose.connection.on('disconnected', () => {
        console.log('MongoDB disconnected')
      })

      mongoose.connection.on('reconnected', () => {
        console.log('MongoDB reconnected')
      })

      // Graceful shutdown
      process.on('SIGINT', async () => {
        await mongoose.connection.close()
        console.log('MongoDB connection closed through app termination')
        process.exit(0)
      })

      return
    } catch (error) {
      const isLast = attempt === maxRetries
      const delay = baseDelayMs * attempt
      console.error(`MongoDB connection attempt ${attempt}/${maxRetries} failed:`, error.message)
      if (isLast) {
        console.error('All MongoDB connection attempts failed. The API will continue to run, but requests will fail until the database is available.')
        return
      }
      await new Promise((r) => setTimeout(r, delay))
    }
  }
}

module.exports = connectDB;
