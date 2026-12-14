const express = require('express')
const morgan = require('morgan')
const app = express()
let persons = [
  { id: '1', name: 'Arto Hellas', number: '040-123456' },
  { id: '2', name: 'Ada Lovelace', number: '39-44-5323523' },
  { id: '3', name: 'Dan Abramov', number: '12-43-234345' },
  { id: '4', name: 'Mary Poppendieck', number: '39-23-6423122' }
]
app.use(express.json())
morgan.token('body', req => JSON.stringify(req.body || {}))
app.use(morgan(':method :url :status :response-time ms - :body'))
app.get('/', (req, res) => res.send('<h1>Phonebook API - Part 3A</h1><p>Try <a href="/api/persons">/api/persons</a> or <a href="/info">/info</a>.</p>'))
app.get('/info', (req, res) => res.send(`<p>Phonebook has info for ${persons.length} people</p><p>${new Date().toString()}</p>`))
app.get('/api/persons', (req, res) => res.json(persons))
app.get('/api/persons/:id', (req, res) => {
  const person = persons.find(p => p.id === req.params.id)
  person ? res.json(person) : res.status(404).json({ error: 'person not found' })
})
app.delete('/api/persons/:id', (req, res) => {
  persons = persons.filter(p => p.id !== req.params.id)
  res.status(204).end()
})
app.post('/api/persons', (req, res) => {
  const { name, number } = req.body
  if (!name || !number) return res.status(400).json({ error: 'name or number missing' })
  if (persons.some(p => p.name.toLowerCase() === name.trim().toLowerCase())) return res.status(400).json({ error: 'name must be unique' })
  const person = { id: String(Math.floor(Math.random() * 1e9)), name: name.trim(), number: number.trim() }
  persons = persons.concat(person)
  res.status(201).json(person)
})
app.use((req, res) => res.status(404).json({ error: 'unknown endpoint' }))
const PORT = process.env.PORT || 3001
app.listen(PORT, () => console.log(`Part3A server running at http://localhost:${PORT}`))
