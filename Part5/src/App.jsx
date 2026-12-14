import { useEffect, useRef, useState } from 'react'
import { Link, Route, Routes, useNavigate } from 'react-router-dom'
import blogsService from './services/blogs'
import loginService from './services/login'
import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import LoginForm from './components/LoginForm'
import Notification from './components/Notification'
import Togglable from './components/Togglable'

const App = () => {
  const [user, setUser] = useState(null)
  const [blogs, setBlogs] = useState([])
  const [notice, setNotice] = useState({ message: '', type: 'success' })
  const navigate = useNavigate()
  const blogFormRef = useRef()

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser')
    if (loggedUserJSON) {
      try {
        const loggedUser = JSON.parse(loggedUserJSON)
        setUser(loggedUser)
        blogsService.setToken(loggedUser.token)
      } catch {
        window.localStorage.removeItem('loggedBlogappUser')
      }
    }
  }, [])

  useEffect(() => {
    if (user) {
      blogsService.setToken(user.token)
      blogsService.getAll()
        .then(data => setBlogs(data.sort((a, b) => b.likes - a.likes)))
        .catch(() => showNotice('Could not load blogs from server', 'error'))
    }
  }, [user])

  const showNotice = (message, type = 'success') => {
    setNotice({ message, type })
    window.setTimeout(() => setNotice({ message: '', type: 'success' }), 5000)
  }

  const handleLogin = async credentials => {
    try {
      const loggedUser = await loginService.login(credentials)
      window.localStorage.setItem('loggedBlogappUser', JSON.stringify(loggedUser))
      blogsService.setToken(loggedUser.token)
      setUser(loggedUser)
      showNotice(`Welcome ${loggedUser.name || loggedUser.username}`)
    } catch {
      showNotice('Wrong username or password', 'error')
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogappUser')
    blogsService.setToken(null)
    setUser(null)
    setBlogs([])
    navigate('/')
    showNotice('Logged out successfully')
  }

  const createBlog = async blogObject => {
    try {
      const created = await blogsService.create(blogObject)
      setBlogs(current => [...current, created].sort((a, b) => b.likes - a.likes))
      blogFormRef.current?.hide?.()
      showNotice(`A new blog "${created.title}" added`)
    } catch {
      showNotice('Could not create blog', 'error')
    }
  }

  const likeBlog = async blog => {
    try {
      const updated = await blogsService.update(blog.id, {
        ...blog, user: blog.user?.id || blog.user, likes: blog.likes + 1,
      })
      setBlogs(current => current.map(item => item.id === updated.id ? updated : item)
        .sort((a, b) => b.likes - a.likes))
      showNotice(`You liked "${blog.title}"`)
    } catch {
      showNotice('Could not update blog', 'error')
    }
  }

  const removeBlog = async blog => {
    if (!window.confirm(`Remove "${blog.title}" by ${blog.author}?`)) return
    try {
      await blogsService.remove(blog.id)
      setBlogs(current => current.filter(item => item.id !== blog.id))
      showNotice(`Removed "${blog.title}"`)
    } catch {
      showNotice('Could not remove blog', 'error')
    }
  }

  const canRemove = blog => {
    const blogUserId = blog.user?.id || blog.user
    return Boolean(user && blogUserId && blogUserId === user.id)
  }

  if (!user) {
    return (
      <main className="container">
        <h1>Blog List</h1>
        <Notification message={notice.message} type={notice.type} />
        <LoginForm onLogin={handleLogin} />
      </main>
    )
  }

  return (
    <main className="container">
      <header className="topbar">
        <h1>Blog List</h1>
        <nav><Link to="/">Blogs</Link></nav>
        <span data-testid="logged-user">{user.name || user.username} logged in</span>
        <button className="secondary" onClick={handleLogout}>Logout</button>
      </header>
      <Notification message={notice.message} type={notice.type} />
      <Routes>
        <Route path="/" element={
          <>
            <Togglable buttonLabel="Create new blog">
              <BlogForm createBlog={createBlog} />
            </Togglable>
            <section aria-label="Blogs">
              {blogs.map(blog => (
                <Blog key={blog.id} blog={blog} onLike={likeBlog}
                  onRemove={removeBlog} canRemove={canRemove(blog)} />
              ))}
            </section>
          </>
        } />
        <Route path="*" element={<p>Page not found</p>} />
      </Routes>
    </main>
  )
}

export default App
