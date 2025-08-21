const express = require('express')
const cors = require('cors')
const router = express.Router();
const UserAddition = require('../models/UserAddingSchema')

router.get('/getUsers', async (req, res) => {
  try {
    let users = await UserAddition.find();
    res.status(200).send({ status: 'success', message: 'users fetched successfully', data: users });
  } catch (err) {
    res.status(500).send({ status: 'error', message: 'failed to fetch users', error: err });
  }
});

module.exports = router;
