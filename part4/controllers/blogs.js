const blogsRouter = require('express').Router()
const Blog = require('../models/blog')
const User = require('../models/user')

blogsRouter.get('/', async (request, response, next) => {
  try {
    const blogs = await Blog.find({}).populate('user', { username: 1, name: 1 })
    response.json(blogs)
  } catch (error) { next(error) }
})

blogsRouter.post('/', async (request, response, next) => {
  try {
    if (!request.user) return response.status(401).json({ error: 'token missing or invalid' })
    const { title, author, url, likes } = request.body
    if (!title || !url) return response.status(400).json({ error: 'title and url are required' })
    const blog = new Blog({ title, author, url, likes: likes === undefined ? 0 : likes, user: request.user._id })
    const savedBlog = await blog.save()
    request.user.blogs = request.user.blogs.concat(savedBlog._id)
    await request.user.save()
    response.status(201).json(await savedBlog.populate('user', { username: 1, name: 1 }))
  } catch (error) { next(error) }
})

blogsRouter.delete('/:id', async (request, response, next) => {
  try {
    if (!request.user) return response.status(401).json({ error: 'token missing or invalid' })
    const blog = await Blog.findById(request.params.id)
    if (!blog) return response.status(204).end()
    if (blog.user && blog.user.toString() !== request.user._id.toString()) {
      return response.status(403).json({ error: 'only the creator can delete this blog' })
    }
    await Blog.findByIdAndDelete(request.params.id)
    await User.findByIdAndUpdate(request.user._id, { $pull: { blogs: blog._id } })
    response.status(204).end()
  } catch (error) { next(error) }
})

blogsRouter.put('/:id', async (request, response, next) => {
  try {
    const updated = await Blog.findByIdAndUpdate(
      request.params.id,
      { likes: request.body.likes },
      { new: true, runValidators: true, context: 'query' }
    ).populate('user', { username: 1, name: 1 })
    if (!updated) return response.status(404).end()
    response.json(updated)
  } catch (error) { next(error) }
})

module.exports = blogsRouter
