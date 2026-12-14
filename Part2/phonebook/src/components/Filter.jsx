const Filter = ({ value, onChange }) => (
  <div className="field">
    <label htmlFor="filter">Filter shown with</label>
    <input
      id="filter"
      value={value}
      onChange={event => onChange(event.target.value)}
      placeholder="Search by name"
    />
  </div>
)

export default Filter
