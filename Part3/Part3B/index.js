const express = require('express')
const morgan = require('morgan')
const cors = require('cors')
const path = require('path')
const fs = require('fs')
const app = express()
const dataFile = path.join(__dirname, 'data', 'persons.json')
fs.mkdirSync(path.dirname(dataFile), { recursive: true })
const initial = [
  { id: '1', name: 'Arto Hellas', number: '040-123456' },
  { id: '2', name: 'Ada Lovelace', number: '39-44-5323523' },
  { id: '3', name: 'Dan Abramov', number: '12-43-234345' },
  { id: '4', name: 'Mary Poppendieck', number: '39-23-6423122' }
]
if (!fs.existsSync(dataFile)) fs.writeFileSync(dataFile, JSON.stringify(initial, null, 2))
const readPeople = () => JSON.parse(fs.readFileSync(dataFile, 'utf8'))
const savePeople = people => fs.writeFileSync(dataFile, JSON.stringify(people, null, 2))
app.use(cors()); app.use(express.json()); morgan.token('body', req => JSON.stringify(req.body || {})); app.use(morgan(':method :url :status :response-time ms :body'))
app.use(express.static(path.join(__dirname, 'public')))
app.get('/api/persons', (req, res) => res.json(readPeople()))
app.get('/api/persons/:id', (req, res) => { const person = readPeople().find(p => p.id === req.params.id); person ? res.json(person) : res.status(404).json({ error: 'person not found' }) })
app.get('/info', (req, res) => res.send(`<p>Phonebook has info for ${readPeople().length} people</p><p>${new Date().toString()}</p>`))
app.post('/api/persons', (req, res) => { const { name, number } = req.body; if (!name || !number) return res.status(400).json({ error: 'name or number missing' }); const people = readPeople(); if (people.some(p => p.name.toLowerCase() === name.trim().toLowerCase())) return res.status(400).json({ error: 'name must be unique' }); const person = { id: String(Math.floor(Math.random() * 1e9)), name: name.trim(), number: number.trim() }; people.push(person); savePeople(people); res.status(201).json(person) })
app.delete('/api/persons/:id', (req, res) => { savePeople(readPeople().filter(p => p.id !== req.params.id)); res.status(204).end() })
app.use((req, res) => res.status(404).json({ error: 'unknown endpoint' }))
const PORT = process.env.PORT || 3001
app.listen(PORT, () => console.log(`Part3B ready at http://localhost:${PORT}`))
