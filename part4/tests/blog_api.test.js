const { test, before, after, beforeEach, describe } = require('node:test')
const assert = require('node:assert/strict')
const mongoose = require('mongoose')
const supertest = require('supertest')
const bcrypt = require('bcrypt')
const app = require('../app')
const Blog = require('../models/blog')
const User = require('../models/user')
const config = require('../utils/config')

const api = supertest(app)
let token
let user
const initialBlogs = [
  { title: 'First blog', author: 'Author One', url: 'https://example.com/1', likes: 5 },
  { title: 'Second blog', author: 'Author Two', url: 'https://example.com/2', likes: 3 }
]

before(async () => {
  if (!config.MONGODB_URI) throw new Error('TEST_MONGODB_URI must be set in .env')
  await mongoose.connect(config.MONGODB_URI, { family: 4 })
})

beforeEach(async () => {
  await Blog.deleteMany({})
  await User.deleteMany({})
  const passwordHash = await bcrypt.hash('secret123', 10)
  user = await new User({ username: 'tester', name: 'Test User', passwordHash }).save()
  const login = await api.post('/api/login').send({ username: 'tester', password: 'secret123' })
  token = login.body.token
  const savedBlogs = await Blog.insertMany(
  initialBlogs.map(blog => ({ ...blog, user: user._id }))
)

user.blogs = savedBlogs.map(blog => blog._id)
await user.save()
})

after(async () => { await mongoose.connection.close() })

describe('blog API', () => {
  test('blogs are returned as JSON', async () => {
    const response = await api.get('/api/blogs').expect(200).expect('Content-Type', /application\/json/)
    assert.equal(response.body.length, 2)
  })
  test('blogs have id instead of _id', async () => {
    const response = await api.get('/api/blogs')
    assert.ok(response.body[0].id)
    assert.equal(response.body[0]._id, undefined)
  })
  test('a blog can be added with a valid token', async () => {
    const newBlog = { title: 'New blog', author: 'New Author', url: 'https://example.com/new', likes: 8 }
    const response = await api.post('/api/blogs').set('Authorization', `Bearer ${token}`).send(newBlog).expect(201)
    assert.equal(response.body.title, newBlog.title)
    assert.equal(response.body.likes, 8)
    const blogs = await api.get('/api/blogs')
    assert.equal(blogs.body.length, 3)
  })
  test('likes default to zero', async () => {
    const response = await api.post('/api/blogs').set('Authorization', `Bearer ${token}`).send({ title: 'No likes', url: 'https://example.com/no-likes' }).expect(201)
    assert.equal(response.body.likes, 0)
  })
  test('title and url are required', async () => {
    await api.post('/api/blogs').set('Authorization', `Bearer ${token}`).send({ author: 'Missing fields' }).expect(400)
  })
  test('adding a blog requires a token', async () => {
    await api.post('/api/blogs').send({ title: 'No token', url: 'https://example.com' }).expect(401)
  })
  test('a blog can be deleted by its creator', async () => {
    const blogs = await Blog.find({})
    await api.delete(`/api/blogs/${blogs[0]._id}`).set('Authorization', `Bearer ${token}`).expect(204)
    assert.equal((await Blog.find({})).length, 1)
  })
  test('a blog can be updated', async () => {
    const blogs = await Blog.find({})
    const response = await api.put(`/api/blogs/${blogs[0]._id}`).send({ likes: 99 }).expect(200)
    assert.equal(response.body.likes, 99)
  })
  test('users are returned with their blogs', async () => {
    const response = await api.get('/api/users').expect(200)
    assert.equal(response.body[0].username, 'tester')
    assert.equal(response.body[0].blogs.length, 2)
    assert.equal(response.body[0].passwordHash, undefined)
  })
  test('a new user can be created', async () => {
    const response = await api.post('/api/users').send({ username: 'another', name: 'Another', password: 'pass123' }).expect(201)
    assert.equal(response.body.username, 'another')
    assert.equal(response.body.passwordHash, undefined)
  })
  test('short username or password is rejected', async () => {
    await api.post('/api/users').send({ username: 'ab', password: 'secret' }).expect(400)
    await api.post('/api/users').send({ username: 'validuser', password: '12' }).expect(400)
  })
  test('login returns a token with correct credentials', async () => {
    const response = await api.post('/api/login').send({ username: 'tester', password: 'secret123' }).expect(200)
    assert.ok(response.body.token)
  })
  test('login fails with incorrect credentials', async () => {
    await api.post('/api/login').send({ username: 'tester', password: 'wrong' }).expect(401)
  })
})
