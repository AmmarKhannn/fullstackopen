import Notification from './components/Notification'
import AnecdoteList from './components/AnecdoteList'
import AnecdoteForm from './components/AnecdoteForm'
const App=()=> <main className="app-shell"><header><span className="eyebrow">FULL STACK OPEN · PART 6</span><h1>Query Anecdotes</h1><p>TanStack Query + React Context API</p></header><Notification/><AnecdoteList/><AnecdoteForm/></main>
export default App
