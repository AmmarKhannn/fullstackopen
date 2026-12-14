require('dotenv').config()
const mongoose = require('mongoose')
const Person = require('./models/person')
const [passwordOrName, possibleName, possibleNumber] = process.argv.slice(2)
const uri = process.env.MONGODB_URI
if (!uri) { console.error('MONGODB_URI is missing. Copy .env.example to .env and add your Atlas URI.'); process.exit(1) }
const run = async () => {
  await mongoose.connect(uri, { family: 4 })
  if (!passwordOrName) {
    const persons = await Person.find({}).sort({ name: 1 })
    console.log('phonebook:')
    persons.forEach(p => console.log(`${p.name} ${p.number}`))
  } else if (!possibleName) {
    const persons = await Person.find({}).sort({ name: 1 })
    console.log('phonebook:')
    persons.forEach(p => console.log(`${p.name} ${p.number}`))
  } else if (!possibleNumber) {
    console.error('Usage: node mongo.js "Person Name" 040-123456 (connection comes from .env)')
    process.exitCode = 1
  } else {
    const person = new Person({ name: passwordOrName, number: possibleNumber })
    await person.save()
    console.log(`added ${passwordOrName} number ${possibleNumber} to phonebook`)
  }
  await mongoose.connection.close()
}
run().catch(async error => { console.error(error.message); await mongoose.connection.close(); process.exitCode = 1 })
