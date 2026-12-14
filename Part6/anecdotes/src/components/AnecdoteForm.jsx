import {useAnecdoteActions} from '../store'
import {useNotificationStore} from '../notificationStore'
const AnecdoteForm=()=>{const {create}=useAnecdoteActions();const show=useNotificationStore(s=>s.show)
 const submit=async e=>{e.preventDefault();const content=e.target.anecdote.value.trim();if(!content)return;try{await create(content);e.target.reset();show(`A new anecdote "${content}" created`)}catch{show('Could not create anecdote. Is JSON Server running?')}}
 return <form onSubmit={submit} className="create-form"><h2>Create new</h2><input name="anecdote" aria-label="Anecdote" placeholder="Write an anecdote..." required minLength="5"/><button type="submit">Create</button></form>}
export default AnecdoteForm
