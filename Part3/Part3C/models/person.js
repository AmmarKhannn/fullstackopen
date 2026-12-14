const mongoose = require('mongoose')
const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  number: { type: String, required: true }
})
personSchema.set('toJSON', { transform: (doc, obj) => { obj.id = obj._id.toString(); delete obj._id; delete obj.__v } })
module.exports = mongoose.model('Person', personSchema)
