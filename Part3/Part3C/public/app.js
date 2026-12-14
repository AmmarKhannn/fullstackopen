const form = document.getElementById('person-form')
const peopleEl = document.getElementById('people')
const notice = document.getElementById('notice')
const filter = document.getElementById('filter')
let people = []
const showNotice = (message, error = false) => { notice.textContent = message; notice.className = error ? 'error' : '' }
const render = () => {
  const term = filter.value.toLowerCase()
  const visible = people.filter(p => `${p.name} ${p.number}`.toLowerCase().includes(term))
  document.getElementById('count').textContent = `${people.length} contact${people.length === 1 ? '' : 's'}`
  peopleEl.innerHTML = ''
  if (!visible.length) { peopleEl.innerHTML = '<p class="sub">No contacts found.</p>'; return }
  visible.forEach(person => {
    const row = document.createElement('div'); row.className = 'person'
    const details = document.createElement('div'); const name = document.createElement('strong'); name.textContent = person.name
    const number = document.createElement('small'); number.textContent = person.number
    details.append(name, number)
    const button = document.createElement('button'); button.className = 'delete'; button.textContent = 'Delete'
    button.addEventListener('click', async () => {
      if (!confirm(`Delete ${person.name}?`)) return
      try { await fetch(`/api/persons/${person.id}`, { method: 'DELETE' }); await load(); showNotice(`${person.name} deleted.`) }
      catch { showNotice('Could not delete this contact.', true) }
    })
    row.append(details, button); peopleEl.append(row)
  })
}
const load = async () => { const response = await fetch('/api/persons'); if (!response.ok) throw new Error('Could not load contacts'); people = await response.json(); render() }
form.addEventListener('submit', async event => {
  event.preventDefault(); const data = Object.fromEntries(new FormData(form))
  try {
    const response = await fetch('/api/persons', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
    const result = await response.json()
    if (!response.ok) throw new Error(result.error || 'Request failed')
    form.reset(); await load(); showNotice(`${result.name} added successfully.`)
  } catch (error) { showNotice(error.message, true) }
})
filter.addEventListener('input', render)
load().catch(error => showNotice(error.message, true))