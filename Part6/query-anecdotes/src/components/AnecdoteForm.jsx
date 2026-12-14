import {useCreateAnecdote} from '../hooks/useAnecdotes'
import {useNotify} from '../NotificationContext'
const AnecdoteForm=()=>{const create=useCreateAnecdote();const {notify}=useNotify()
 const submit=event=>{event.preventDefault();const content=event.target.anecdote.value.trim();create.mutate(content,{onSuccess:()=>{event.target.reset();notify(`A new anecdote "${content}" created`)},onError:error=>notify(`Could not create anecdote: ${error.message}`)})}
 return <form className="create-form" onSubmit={submit}><h2>Create new</h2><input name="anecdote" aria-label="Anecdote" placeholder="At least five characters..." required/><button disabled={create.isPending}>Create</button></form>}
export default AnecdoteForm
