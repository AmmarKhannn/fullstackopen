const dummy = _blogs => 1
const totalLikes = blogs => blogs.reduce((sum, blog) => sum + (blog.likes || 0), 0)
const favoriteBlog = blogs => blogs.length === 0 ? undefined : blogs.reduce((favorite, blog) => blog.likes > favorite.likes ? blog : favorite)
const mostBlogs = blogs => {
  const counts = blogs.reduce((result, blog) => {
    result[blog.author] = (result[blog.author] || 0) + 1
    return result
  }, {})
  const author = Object.keys(counts).reduce((best, current) => counts[current] > counts[best] ? current : best, Object.keys(counts)[0])
  return author === undefined ? undefined : { author, blogs: counts[author] }
}
const mostLikes = blogs => {
  const totals = blogs.reduce((result, blog) => {
    result[blog.author] = (result[blog.author] || 0) + (blog.likes || 0)
    return result
  }, {})
  const author = Object.keys(totals).reduce((best, current) => totals[current] > totals[best] ? current : best, Object.keys(totals)[0])
  return author === undefined ? undefined : { author, likes: totals[author] }
}
module.exports = { dummy, totalLikes, favoriteBlog, mostBlogs, mostLikes }
