import { useEffect, useState } from 'react'
import anecdoteService from '../services/anecdotes'

// Return reset separately so it is never accidentally spread onto a DOM input.
export const useField = (type) => {
  const [value, setValue] = useState('')
  const onChange = (event) => setValue(event.target.value)
  const reset = () => setValue('')
  return { type, value, onChange, reset }
}

// Module-level state keeps independently mounted consumers in sync for this small exercise app.
let cachedAnecdotes = []
const listeners = new Set()
const publish = (next) => { cachedAnecdotes = next; listeners.forEach((listener) => listener(next)) }
export const useAnecdotes = () => {
  const [anecdotes, setAnecdotes] = useState(cachedAnecdotes)
  useEffect(() => {
    const listener = (next) => setAnecdotes(next)
    listeners.add(listener)
    if (cachedAnecdotes.length === 0) anecdoteService.getAll().then(publish).catch(console.error)
    return () => listeners.delete(listener)
  }, [])
  const addAnecdote = async (content) => { const created = await anecdoteService.create(content); publish([...cachedAnecdotes, created]); return created }
  const deleteAnecdote = async (id) => { await anecdoteService.remove(id); publish(cachedAnecdotes.filter((a) => a.id !== id)) }
  return { anecdotes, addAnecdote, deleteAnecdote }
}