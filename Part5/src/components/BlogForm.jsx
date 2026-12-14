import { useState } from 'react'
import PropTypes from 'prop-types'

const BlogForm = ({ createBlog }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const submit = async event => {
    event.preventDefault()
    await createBlog({ title, author, url })
    setTitle('')
    setAuthor('')
    setUrl('')
  }

  return (
    <form onSubmit={submit} className="panel blog-form">
      <h3>Create a new blog</h3>
      <label htmlFor="blog-title">Title</label>
      <input id="blog-title" value={title} onChange={e => setTitle(e.target.value)} />
      <label htmlFor="blog-author">Author</label>
      <input id="blog-author" value={author} onChange={e => setAuthor(e.target.value)} />
      <label htmlFor="blog-url">URL</label>
      <input id="blog-url" value={url} onChange={e => setUrl(e.target.value)} />
      <button type="submit">Create</button>
    </form>
  )
}

BlogForm.propTypes = { createBlog: PropTypes.func.isRequired }
export default BlogForm
