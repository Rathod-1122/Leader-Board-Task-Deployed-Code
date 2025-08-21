const express = require('express')
const router = express.Router();
const UserAddition = require('../models/UserAddingSchema')
const HistoryData = require('../models/HistoryDataSchema')

router.put('/claimPointsAPI/:id', async (req, res) => {
  console.log('inside the claim points api')
  // generate random points (between 1 and 10)
  let randomPoints = Math.floor(Math.random() * 10) + 1;

  try {
    let updatedUser = await UserAddition.findByIdAndUpdate(req.params.id, { points: randomPoints }, { new: true });
    console.log('points claimed successfully')

  } catch (err) {
    console.error('Error claiming points:', err);
    res.status(500).json({ message: 'Error claiming points', error: err.message });
  }
  console.log('the claimed points are:', randomPoints);


  let listOfUsers = await UserAddition.find();
  // console.log('the list of users are:',listOfUsers)

  let listOfPoints = [];
  for (let i = 0; i < listOfUsers.length; i++) {
    listOfPoints.push({ id: listOfUsers[i]._id, point: listOfUsers[i].points });
  }

  // console.log('the history of points is:', listOfPoints)

  try {
    let newHistory = new HistoryData({ history: [...listOfPoints] })
    await newHistory.save();
    console.log('the data history has saved successfully')
  } catch (err) {
    console.error('Error saving history data:', err);
  }


  for (let i = 0; i < listOfUsers.length - 1; i++) {
    for (let j = 0; j < listOfUsers.length - 1 - i; j++) {
      if (listOfUsers[j].points < listOfUsers[j + 1].points) {
        let temp = listOfUsers[j];
        listOfUsers[j] = listOfUsers[j + 1];
        listOfUsers[j + 1] = temp;
      }
    }
  }
  console.log('the sorted list of users are:', listOfUsers);
  res.json({ message: 'Points claimed and users sorted', data: listOfUsers });

})

module.exports = router;