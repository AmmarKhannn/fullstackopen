import { useState } from 'react'
import PropTypes from 'prop-types'

const LoginForm = ({ onLogin }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const submit = async event => {
    event.preventDefault()
    await onLogin({ username, password })
    setPassword('')
  }

  return (
    <form onSubmit={submit} className="panel login-form">
      <h2>Log in to application</h2>
      <label htmlFor="username">Username</label>
      <input id="username" name="username" value={username}
        onChange={({ target }) => setUsername(target.value)} autoComplete="username" />
      <label htmlFor="password">Password</label>
      <input id="password" name="password" type="password" value={password}
        onChange={({ target }) => setPassword(target.value)} autoComplete="current-password" />
      <button type="submit">Login</button>
    </form>
  )
}

LoginForm.propTypes = { onLogin: PropTypes.func.isRequired }
export default LoginForm
