import {useAnecdotes,useVoteAnecdote} from '../hooks/useAnecdotes'
import {useNotify} from '../NotificationContext'
const AnecdoteList=()=>{const query=useAnecdotes();const vote=useVoteAnecdote();const {notify}=useNotify()
 if(query.isPending)return <p>Loading anecdotes...</p>
 if(query.isError)return <div className="error" role="alert"><h2>Something went wrong</h2><p>{query.error.message}</p><p>Check that the JSON Server is running on port 3002.</p></div>
 const sorted=[...query.data].sort((a,b)=>b.votes-a.votes)
 return <section><h2>Anecdotes</h2><ul className="anecdote-list">{sorted.map(a=><li key={a.id} data-testid="anecdote"><div className="content">{a.content}</div><div className="meta"><span>{a.votes} votes</span><button disabled={vote.isPending} onClick={()=>vote.mutate({id:a.id,anecdote:{...a,votes:a.votes+1}},{onSuccess:()=>notify(`You voted for: ${a.content}`),onError:error=>notify(error.message)})}>Vote</button></div></li>)}</ul></section>
}
export default AnecdoteList
