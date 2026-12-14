import { create } from 'zustand'
import anecdoteService from './services/anecdotes'

export const useAnecdoteStore = create((set, get) => ({
  anecdotes: [],
  filter: '',
  actions: {
    initialize: async () => { const anecdotes = await anecdoteService.getAll(); set({anecdotes}) },
    create: async content => { const created = await anecdoteService.createNew(content); set(s => ({anecdotes:s.anecdotes.concat(created)})); return created },
    vote: async id => {
      const current = get().anecdotes.find(a => String(a.id) === String(id))
      if (!current) return
      const updated = await anecdoteService.update(id, {...current, votes:current.votes+1})
      set(s => ({anecdotes:s.anecdotes.map(a => String(a.id) === String(id) ? updated : a)}))
      return updated
    },
    remove: async id => { await anecdoteService.remove(id); set(s => ({anecdotes:s.anecdotes.filter(a => String(a.id)!==String(id))})) },
    setFilter: filter => set({filter})
  }
}))
export const useAnecdotes = () => {
  const anecdotes = useAnecdoteStore(s=>s.anecdotes)
  const filter = useAnecdoteStore(s=>s.filter)
  return anecdotes.filter(a=>a.content.toLowerCase().includes(filter.toLowerCase())).toSorted
    ? anecdotes.filter(a=>a.content.toLowerCase().includes(filter.toLowerCase())).toSorted((a,b)=>b.votes-a.votes)
    : [...anecdotes.filter(a=>a.content.toLowerCase().includes(filter.toLowerCase()))].sort((a,b)=>b.votes-a.votes)
}
export const useAnecdoteActions = () => useAnecdoteStore(s=>s.actions)
export const useFilter = () => useAnecdoteStore(s=>s.filter)
