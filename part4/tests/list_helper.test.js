const { test, describe } = require('node:test')
const assert = require('node:assert/strict')
const helper = require('../utils/list_helper')
const blogs = [
  { title: 'A', author: 'Robert C. Martin', likes: 5 },
  { title: 'B', author: 'Edsger W. Dijkstra', likes: 10 },
  { title: 'C', author: 'Robert C. Martin', likes: 7 },
  { title: 'D', author: 'Edsger W. Dijkstra', likes: 7 },
  { title: 'E', author: 'Robert C. Martin', likes: 2 }
]
describe('blog list helper', () => {
  test('dummy returns one', () => assert.equal(helper.dummy([]), 1))
  test('total likes of empty list is zero', () => assert.equal(helper.totalLikes([]), 0))
  test('total likes are calculated', () => assert.equal(helper.totalLikes(blogs), 31))
  test('favorite blog is returned', () => assert.deepEqual(helper.favoriteBlog(blogs), blogs[1]))
  test('most blogs author is returned', () => assert.deepEqual(helper.mostBlogs(blogs), { author: 'Robert C. Martin', blogs: 3 }))
  test('most likes author is returned', () => assert.deepEqual(helper.mostLikes(blogs), { author: 'Edsger W. Dijkstra', likes: 17 }))
  test('empty lists return undefined for favorites', () => {
    assert.equal(helper.favoriteBlog([]), undefined)
    assert.equal(helper.mostBlogs([]), undefined)
    assert.equal(helper.mostLikes([]), undefined)
  })
})
