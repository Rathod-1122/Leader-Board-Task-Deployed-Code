const express = require('express')
const cors = require('cors')
const router = express.Router();
const UserAddition = require('../models/UserAddingSchema')

router.post('/addUser', async (req, res) => {

  // console.log('inside the add user api', req.body)
  try {
    let user = new UserAddition(req.body);
    await user.save();
    res.status(201).send({ status: 'success', message: 'user added successfully', data: user });
  } catch (err) {

  }
})

module.exports = router