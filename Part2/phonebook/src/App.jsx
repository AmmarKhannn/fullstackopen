import { useEffect, useMemo, useState } from 'react'
import personsService from './services/persons.js'
import Filter from './components/Filter.jsx'
import PersonForm from './components/PersonForm.jsx'
import Persons from './components/Persons.jsx'
import Notification from './components/Notification.jsx'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')
  const [notice, setNotice] = useState({ message: '', type: 'success' })

  useEffect(() => {
    personsService.getAll()
      .then(initialPersons => setPersons(initialPersons))
      .catch(() => showNotice('Could not load phonebook. Is the JSON server running?', 'error'))
  }, [])

  const showNotice = (message, type = 'success') => {
    setNotice({ message, type })
    window.clearTimeout(showNotice.timeout)
    showNotice.timeout = window.setTimeout(() => {
      setNotice({ message: '', type: 'success' })
    }, 5000)
  }

  const filteredPersons = useMemo(() => {
    const query = filter.trim().toLowerCase()
    return persons.filter(person => person.name.toLowerCase().includes(query))
  }, [persons, filter])

  const addPerson = event => {
    event.preventDefault()
    const cleanName = newName.trim()
    const cleanNumber = newNumber.trim()

    if (!cleanName || !cleanNumber) {
      showNotice('Enter both a name and a phone number.', 'error')
      return
    }

    const existing = persons.find(person => person.name.toLowerCase() === cleanName.toLowerCase())

    if (existing) {
      const shouldUpdate = window.confirm(
        `${existing.name} is already in the phonebook. Replace the old number?`,
      )
      if (!shouldUpdate) return

      const updated = { ...existing, number: cleanNumber }
      personsService.update(existing.id, updated)
        .then(returnedPerson => {
          setPersons(persons.map(person => person.id === existing.id ? returnedPerson : person))
          setNewName('')
          setNewNumber('')
          showNotice(`Updated ${existing.name}'s number.`)
        })
        .catch(() => showNotice(`Information for ${existing.name} was already removed from the server.`, 'error'))
      return
    }

    const personObject = { name: cleanName, number: cleanNumber }
    personsService.create(personObject)
      .then(returnedPerson => {
        setPersons(persons.concat(returnedPerson))
        setNewName('')
        setNewNumber('')
        showNotice(`Added ${cleanName}.`)
      })
      .catch(() => showNotice('Could not add the person. Please try again.', 'error'))
  }

  const deletePerson = person => {
    if (!window.confirm(`Delete ${person.name}?`)) return

    personsService.remove(person.id)
      .then(() => {
        setPersons(persons.filter(item => item.id !== person.id))
        showNotice(`Deleted ${person.name}.`)
      })
      .catch(() => showNotice(`${person.name} was already removed from the server.`, 'error'))
  }

  return (
    <main className="app">
      <header className="page-header">
        <p className="eyebrow">FULL STACK OPEN · PART 2</p>
        <h1>Phonebook</h1>
        <p className="subtitle">Keep your contacts organized.</p>
      </header>

      <Notification message={notice.message} type={notice.type} />

      <section className="panel">
        <h2>Search contacts</h2>
        <Filter value={filter} onChange={setFilter} />
      </section>

      <section className="panel">
        <h2>Add a new contact</h2>
        <PersonForm
          name={newName}
          number={newNumber}
          onNameChange={setNewName}
          onNumberChange={setNewNumber}
          onSubmit={addPerson}
        />
      </section>

      <section className="panel">
        <div className="list-heading">
          <h2>Numbers</h2>
          <span>{filteredPersons.length} shown</span>
        </div>
        {filteredPersons.length > 0
          ? <Persons persons={filteredPersons} onDelete={deletePerson} />
          : <p className="empty-state">No contacts match your search.</p>}
      </section>

      <footer>Full Stack Open — Part 2 Phonebook project</footer>
    </main>
  )
}

export default App
