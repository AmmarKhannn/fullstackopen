import Person from './Person.jsx'

const Persons = ({ persons, onDelete }) => (
  <ul className="people-list">
    {persons.map(person => (
      <Person key={person.id} person={person} onDelete={onDelete} />
    ))}
  </ul>
)

export default Persons
