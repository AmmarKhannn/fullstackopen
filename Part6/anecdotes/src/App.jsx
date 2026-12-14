
import React, { useEffect, useState } from 'react'
import { useAnecdoteActions } from './store'
import Notification from './components/Notification'
import Filter from './components/Filter'
import AnecdoteList from './components/AnecdoteList'
import AnecdoteForm from './components/AnecdoteForm'

const App = () => {
  const { initialize } = useAnecdoteActions()
  const [error, setError] = useState('')

  useEffect(() => {
    initialize().catch(() =>
      setError('Could not load anecdotes. Start the JSON Server with npm run server.')
    )
  }, [initialize])

  return (
    <main className="app-shell">
      <header>
        <span className="eyebrow">FULL STACK OPEN · PART 6</span>
        <h1>Anecdotes</h1>
        <p>Zustand state management + Fetch API</p>
      </header>

      <Notification />
      {error && <p className="error" role="alert">{error}</p>}
      <Filter />
      <AnecdoteList />
      <AnecdoteForm />
    </main>
  )
}

export default App
