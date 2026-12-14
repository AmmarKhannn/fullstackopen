const Person = ({ person, onDelete }) => (
  <li className="person-row">
    <span><strong>{person.name}</strong> — {person.number}</span>
    <button className="delete-button" onClick={() => onDelete(person)} type="button">
      Delete
    </button>
  </li>
)

export default Person
