import { Link } from 'react-router-dom'
import { useAnecdotes, useField } from './hooks'
export const Menu = () => <nav><Link to="/">Anecdotes</Link><Link to="/create">Create</Link><Link to="/about">About</Link></nav>
export const AnecdoteList = () => {
 const { anecdotes, deleteAnecdote } = useAnecdotes()
 return <section><h2>All anecdotes</h2>{anecdotes.map(a => <article className="anecdote" key={a.id}><Link to={`/anecdotes/${a.id}`}>{a.content}</Link><span>{a.votes} votes</span><button onClick={() => deleteAnecdote(a.id)}>delete</button></article>)}</section>
}
export const CreateNew = () => {
 const content = useField('text'); const { addAnecdote } = useAnecdotes(); const { reset, ...contentProps } = content
 const submit = async (event) => { event.preventDefault(); if (!content.value.trim()) return; await addAnecdote(content.value.trim()); content.reset() }
 return <section><h2>Create anecdote</h2><form onSubmit={submit}><input {...contentProps} placeholder="Write an anecdote"/><button type="submit">create</button><button type="button" onClick={reset}>reset</button></form></section>
}
export const About = () => <section><h2>About</h2><p>Software anecdotes — practice with custom React hooks and Fetch API.</p></section>
export const AnecdoteDetail = () => { const { anecdotes } = useAnecdotes(); const id = window.location.pathname.split('/').pop(); const item = anecdotes.find(a => a.id === id); return <section><h2>Anecdote</h2>{item ? <p>{item.content} · {item.votes} votes</p> : <p>Anecdote not found.</p>}</section> }
export const Footer = () => <footer>Full Stack Open · Part 7</footer>