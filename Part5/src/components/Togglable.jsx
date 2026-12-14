import { useRef, useState } from 'react'
import PropTypes from 'prop-types'

const Togglable = ({ buttonLabel, children }) => {
  const [visible, setVisible] = useState(false)
  const contentRef = useRef()

  const hide = () => setVisible(false)
  const show = () => setVisible(true)

  return (
    <div className="togglable">
      {!visible && <button onClick={show}>{buttonLabel}</button>}
      {visible && (
        <div ref={contentRef} className="togglable-content">
          {children}
          <button onClick={hide}>Cancel</button>
        </div>
      )}
    </div>
  )
}

Togglable.propTypes = {
  buttonLabel: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
}

export default Togglable
