import {useAnecdotes,useAnecdoteActions} from '../store'
import {useNotificationStore} from '../notificationStore'
const AnecdoteList=()=>{const anecdotes=useAnecdotes();const {vote,remove}=useAnecdoteActions();const show=useNotificationStore(s=>s.show)
 return <section><h2>Anecdotes</h2>{anecdotes.length===0&&<p>No anecdotes match your filter.</p>}<ul className="anecdote-list">{anecdotes.map(a=><li key={a.id} data-testid="anecdote"><div className="content">{a.content}</div><div className="meta"><span>{a.votes} votes</span><button onClick={async()=>{try{await vote(a.id);show(`You voted for: ${a.content}`)}catch{show('Voting failed. Please check the server.')}}}>Vote</button>{a.votes===0&&<button className="danger" onClick={async()=>{try{await remove(a.id)}catch{show('Could not delete anecdote.')}}}>Delete</button>}</div></li>)}</ul></section>}
export default AnecdoteList
