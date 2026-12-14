import {useAnecdoteActions,useFilter} from '../store'
const Filter=()=>{const filter=useFilter();const {setFilter}=useAnecdoteActions();return <label className="filter">Filter anecdotes <input data-testid="filter" value={filter} onChange={e=>setFilter(e.target.value)} placeholder="Search by text..."/></label>}
export default Filter
