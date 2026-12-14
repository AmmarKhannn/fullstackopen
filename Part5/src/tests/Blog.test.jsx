import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import Blog from '../components/Blog'

const blog = {
  id: '1', title: 'Testing React', author: 'Moiz', url: 'https://example.com',
  likes: 3, user: { id: 'u1' },
}

describe('Blog component', () => {
  it('shows title and author but hides details by default', () => {
    render(<Blog blog={blog} onLike={vi.fn()} onRemove={vi.fn()} canRemove />)
    expect(screen.getByText('Testing React')).toBeInTheDocument()
    expect(screen.getByText('Moiz')).toBeInTheDocument()
    expect(screen.queryByText('https://example.com')).not.toBeInTheDocument()
  })

  it('shows details after clicking View', async () => {
    const user = userEvent.setup()
    render(<Blog blog={blog} onLike={vi.fn()} onRemove={vi.fn()} canRemove />)
    await user.click(screen.getByRole('button', { name: 'View' }))
    expect(screen.getByText('https://example.com')).toBeInTheDocument()
    expect(screen.getByTestId('likes')).toHaveTextContent('3')
  })

  it('calls the like handler', () => {
    const onLike = vi.fn()
    render(<Blog blog={blog} onLike={onLike} onRemove={vi.fn()} canRemove />)
    fireEvent.click(screen.getByRole('button', { name: 'View' }))
    fireEvent.click(screen.getByRole('button', { name: 'Like' }))
    expect(onLike).toHaveBeenCalledWith(blog)
  })
})
