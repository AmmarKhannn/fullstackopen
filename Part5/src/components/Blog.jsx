import { useState } from 'react'
import PropTypes from 'prop-types'

const Blog = ({ blog, onLike, onRemove, canRemove }) => {
  const [detailsVisible, setDetailsVisible] = useState(false)

  return (
    <article className="blog panel" data-testid="blog">
      <div className="blog-summary">
        <strong>{blog.title}</strong> <span>{blog.author}</span>
        <button className="secondary" onClick={() => setDetailsVisible(!detailsVisible)}>
          {detailsVisible ? 'Hide' : 'View'}
        </button>
      </div>
      {detailsVisible && (
        <div className="blog-details">
          <p>{blog.url}</p>
          <p data-testid="likes">likes {blog.likes}</p>
          <button onClick={() => onLike(blog)}>Like</button>
          {canRemove && <button className="danger" onClick={() => onRemove(blog)}>Remove</button>}
        </div>
      )}
    </article>
  )
}

Blog.propTypes = {
  blog: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    title: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired,
    url: PropTypes.string.isRequired,
    likes: PropTypes.number.isRequired,
    user: PropTypes.object,
  }).isRequired,
  onLike: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
  canRemove: PropTypes.bool,
}

export default Blog
