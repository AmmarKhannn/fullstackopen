import PropTypes from 'prop-types'

const Notification = ({ message, type = 'success' }) => {
  if (!message) return null

  return (
    <div className={`notification ${type}`} role="alert">
      {message}
    </div>
  )
}

Notification.propTypes = {
  message: PropTypes.string,
  type: PropTypes.oneOf(['success', 'error']),
}

export default Notification
