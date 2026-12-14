require('dotenv').config()
const express = require('express')
const morgan = require('morgan')
const mongoose = require('mongoose')
const fs = require('fs')
const path = require('path')
const Person = require('./models/person')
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
const readLocal = () => JSON.parse(fs.readFileSync(dataFile, 'utf8'))
const writeLocal = people => fs.writeFileSync(dataFile, JSON.stringify(people, null, 2))
const useMongo = Boolean(process.env.MONGODB_URI)
if (useMongo) mongoose.connect(process.env.MONGODB_URI, { family: 4 }).then(() => console.log('Connected to MongoDB')).catch(error => console.error('MongoDB connection error:', error.message))
app.use(express.json())
morgan.token('body', req => JSON.stringify(req.body || {}))
app.use(morgan(':method :url :status :response-time ms - :body'))
app.use(express.static(path.join(__dirname, 'public')))
const allPersons = () => useMongo ? Person.find({}) : Promise.resolve(readLocal())
app.get('/api/persons', async (req, res, next) => { try { res.json(await allPersons()) } catch (error) { next(error) } })
app.get('/info', async (req, res, next) => { try { const people = await allPersons(); res.send(`<p>Phonebook has info for ${people.length} people</p><p>${new Date().toString()}</p>`) } catch (error) { next(error) } })
app.get('/api/persons/:id', async (req, res, next) => {
  try {
    const person = useMongo ? await Person.findById(req.params.id) : readLocal().find(p => p.id === req.params.id)
    person ? res.json(person) : res.status(404).json({ error: 'person not found' })
  } catch (error) { next(error) }
})
app.post('/api/persons', async (req, res, next) => {
  try {
    const name = typeof req.body.name === 'string' ? req.body.name.trim() : ''
    const number = typeof req.body.number === 'string' ? req.body.number.trim() : ''
    if (!name || !number) return res.status(400).json({ error: 'name and number are required' })
    if (name.length < 3) return res.status(400).json({ error: 'name must be at least 3 characters long' })
    if (number.length < 8 || !/^\d{2,3}-\d+$/.test(number)) return res.status(400).json({ error: 'phone number must be at least 8 characters and follow 2–3 digits-digits format' })
    const people = await allPersons()
    if (people.some(p => p.name.toLowerCase() === name.toLowerCase())) return res.status(400).json({ error: 'name must be unique' })
    const person = useMongo ? await new Person({ name, number }).save() : { id: String(Math.floor(Math.random() * 1e9)), name, number }
    if (!useMongo) writeLocal([...people, person])
    res.status(201).json(person)
  } catch (error) { next(error) }
})
app.put('/api/persons/:id', async (req, res, next) => {
  try {
    const name = typeof req.body.name === 'string' ? req.body.name.trim() : ''
    const number = typeof req.body.number === 'string' ? req.body.number.trim() : ''
    if (!name || !number) return res.status(400).json({ error: 'name and number are required' })
    if (name.length < 3) return res.status(400).json({ error: 'name must be at least 3 characters long' })
    if (number.length < 8 || !/^\d{2,3}-\d+$/.test(number)) return res.status(400).json({ error: 'invalid phone number format' })
    if (useMongo) {
      const person = await Person.findById(req.params.id)
      if (!person) return res.status(404).end()
      person.name = name; person.number = number
      const updated = await person.save()
      return res.json(updated)
    }
    const people = readLocal(); const index = people.findIndex(p => p.id === req.params.id)
    if (index < 0) return res.status(404).end()
    if (people.some((p, i) => i !== index && p.name.toLowerCase() === name.toLowerCase())) return res.status(400).json({ error: 'name must be unique' })
    people[index] = { ...people[index], name, number }; writeLocal(people); res.json(people[index])
  } catch (error) { next(error) }
})
app.delete('/api/persons/:id', async (req, res, next) => {
  try {
    if (useMongo) await Person.findByIdAndDelete(req.params.id)
    else writeLocal(readLocal().filter(p => p.id !== req.params.id))
    res.status(204).end()
  } catch (error) { next(error) }
})
app.use((req, res) => res.status(404).json({ error: 'unknown endpoint' }))
app.use((error, req, res, next) => {
  console.error(error.message)
  if (error.name === 'CastError') return res.status(400).json({ error: 'malformatted id' })
  if (error.name === 'ValidationError') return res.status(400).json({ error: error.message })
  if (error.code === 11000) return res.status(400).json({ error: 'name must be unique' })
  res.status(500).json({ error: 'internal server error' })
})
const PORT = process.env.PORT || 3001
app.listen(PORT, () => console.log(`Part3D final phonebook: http://localhost:${PORT} (${useMongo ? 'MongoDB' : 'local JSON'} mode)`))
