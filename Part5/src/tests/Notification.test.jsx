import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Notification from '../components/Notification'

describe('Notification', () => {
  it('renders the message', () => {
    render(<Notification message="Blog created" type="success" />)
    expect(screen.getByRole('alert')).toHaveTextContent('Blog created')
  })

  it('renders nothing when message is empty', () => {
    const { container } = render(<Notification message="" />)
    expect(container).toBeEmptyDOMElement()
  })

  it('uses the error style for error messages', () => {
    render(<Notification message="Login failed" type="error" />)
    expect(screen.getByRole('alert')).toHaveClass('error')
  })
})
