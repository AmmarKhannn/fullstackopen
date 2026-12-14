const mongoose = require('mongoose')
const app = require('./app')
const config = require('./utils/config')
const logger = require('./utils/logger')

if (!config.MONGODB_URI) {
  logger.error('Set MONGODB_URI in .env before starting the server.')
  process.exit(1)
}
if (!config.SECRET) {
  logger.error('Set SECRET in .env before starting the server.')
  process.exit(1)
}

mongoose.connect(config.MONGODB_URI, { family: 4 })
  .then(() => logger.info('Connected to MongoDB'))
  .catch(error => logger.error('MongoDB connection error:', error.message))

const server = app.listen(config.PORT, () => logger.info(`Server running on port ${config.PORT}`))

const gracefulShutdown = async () => {
  await mongoose.connection.close()
  server.close(() => process.exit(0))
}
process.on('SIGINT', gracefulShutdown)
process.on('SIGTERM', gracefulShutdown)
