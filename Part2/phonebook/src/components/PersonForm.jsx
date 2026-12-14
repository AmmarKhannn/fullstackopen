const PersonForm = ({ name, number, onNameChange, onNumberChange, onSubmit }) => (
  <form onSubmit={onSubmit} className="person-form">
    <div className="field">
      <label htmlFor="name">Name</label>
      <input
        id="name"
        value={name}
        onChange={event => onNameChange(event.target.value)}
        autoComplete="name"
        required
      />
    </div>
    <div className="field">
      <label htmlFor="number">Phone number</label>
      <input
        id="number"
        value={number}
        onChange={event => onNumberChange(event.target.value)}
        type="tel"
        required
      />
    </div>
    <button type="submit">Add person</button>
  </form>
)

export default PersonForm
