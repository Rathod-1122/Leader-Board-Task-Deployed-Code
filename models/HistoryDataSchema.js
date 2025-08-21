const mongoose = require('mongoose')

let HistoryDataSchema = new mongoose.Schema({
  history: []
})

module.exports = new mongoose.model('HistoryData', HistoryDataSchema, 'HistoryData')