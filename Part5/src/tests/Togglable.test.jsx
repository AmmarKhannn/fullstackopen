import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Togglable from '../components/Togglable'

describe('Togglable', () => {
  it('shows children after opening and hides them after Cancel', async () => {
    const user = userEvent.setup()
    render(<Togglable buttonLabel="Open form"><p>Child content</p></Togglable>)
    expect(screen.queryByText('Child content')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Open form' }))
    expect(screen.getByText('Child content')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(screen.queryByText('Child content')).not.toBeInTheDocument()
  })
})
