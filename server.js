const express = require('express')
const cors = require('cors')
const path = require('path')
const mongoose = require('mongoose')

const app = express();
app.use(cors())
app.use(express.json());

app.listen(4000, () => {
  console.log('Server is running on port 4000')
})


// ----------- DataBase connection -------

let connectTOMDB = async () => {

  try {
    await mongoose.connect('mongodb+srv://kethavathanil17:113355@cluster0.heicga7.mongodb.net/ListOfUsers?retryWrites=true&w=majority&appName=Cluster0')
    console.log('server has connected to the database')

  } catch (err) {
    console.log('server has not connected to the database')
  }
}
connectTOMDB();



app.use('/', require('./routes/AddUser'))
app.use('/', require('./routes/GetUsersList'))
app.use('/', require('./routes/ClaimPointsForUser'))


// Code for Deployment
app.use(express.static(path.join(__dirname, 'userinterface/build')));