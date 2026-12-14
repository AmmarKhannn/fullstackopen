const logger = require('./logger')
const jwt = require('jsonwebtoken')
const config = require('./config')
const User = require('../models/user')

const requestLogger = (request, response, next) => {
  logger.info('Method:', request.method)
  logger.info('Path:  ', request.path)
  logger.info('Body:  ', request.body)
  logger.info('---')
  next()
}

const tokenExtractor = (request, response, next) => {
  const authorization = request.get('authorization')
  if (authorization && authorization.toLowerCase().startsWith('bearer ')) {
    request.token = authorization.substring(7)
  }
  next()
}

const userExtractor = async (request, response, next) => {
  try {
    if (!request.token) return next()
    const decodedToken = jwt.verify(request.token, config.SECRET)
    if (!decodedToken.id) return response.status(401).json({ error: 'token invalid' })
    request.user = await User.findById(decodedToken.id)
    next()
  } catch (error) {
    next(error)
  }
}

const unknownEndpoint = (request, response) => {
  response.status(404).json({ error: 'unknown endpoint' })
}

const errorHandler = (error, request, response, next) => {
  logger.error(error.message)
  if (error.name === 'CastError') return response.status(400).json({ error: 'malformatted id' })
  if (error.name === 'ValidationError') return response.status(400).json({ error: error.message })
  if (error.name === 'JsonWebTokenError') return response.status(401).json({ error: 'token invalid' })
  if (error.name === 'TokenExpiredError') return response.status(401).json({ error: 'token expired' })
  if (error.code === 11000) return response.status(400).json({ error: 'username must be unique' })
  next(error)
}

module.exports = { requestLogger, tokenExtractor, userExtractor, unknownEndpoint, errorHandler }
