const mongoose = require('mongoose')
const phoneRegex = /^\d{2,3}-\d+$/
const personSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Name is required'], minlength: [3, 'Name must be at least 3 characters long'], trim: true },
  number: { type: String, required: [true, 'Phone number is required'], minlength: [8, 'Phone number must be at least 8 characters long'], validate: { validator: value => phoneRegex.test(value), message: 'Phone number must have 2–3 digits, a hyphen, and digits (e.g. 040-1234567)' } }
})
personSchema.set('toJSON', { transform: (doc, obj) => { obj.id = obj._id.toString(); delete obj._id; delete obj.__v } })
module.exports = mongoose.model('Person', personSchema)
