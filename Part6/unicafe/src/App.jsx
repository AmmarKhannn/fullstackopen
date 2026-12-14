import { useFeedback, useFeedbackActions } from './store'

const Statistics = () => {
  const { good, neutral, bad } = useFeedback()
  const all = good + neutral + bad
  if (all === 0) return <p>No feedback given</p>
  const average = (good - bad) / all
  const positive = (good / all) * 100
  return <table><tbody>
    <tr><th>good</th><td>{good}</td></tr>
    <tr><th>neutral</th><td>{neutral}</td></tr>
    <tr><th>bad</th><td>{bad}</td></tr>
    <tr><th>all</th><td>{all}</td></tr>
    <tr><th>average</th><td>{average.toFixed(2)}</td></tr>
    <tr><th>positive</th><td>{positive.toFixed(1)} %</td></tr>
  </tbody></table>
}
const App = () => {
  const actions = useFeedbackActions()
  return <main className="panel">
    <h1>Give feedback</h1>
    <div className="buttons">
      <button onClick={actions.good}>good</button>
      <button onClick={actions.neutral}>neutral</button>
      <button onClick={actions.bad}>bad</button>
    </div>
    <h2>Statistics</h2>
    <Statistics />
  </main>
}
export default App
