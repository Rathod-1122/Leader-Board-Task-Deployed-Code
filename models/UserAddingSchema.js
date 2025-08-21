const mongoose = require('mongoose')

let useNameSchema = new mongoose.Schema({
  name: { type: String, required: true },
  points: Number
})

module.exports = new mongoose.model('UsersList', useNameSchema, 'UsersList')