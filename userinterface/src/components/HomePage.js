
import React, { useEffect, useRef, useState } from 'react'
import axios from 'axios'

function HomePage() {
  // axios.defaults.baseURL = 'http://localhost:4000';

  let nameInputRef = useRef();
  let selectedUserRef = useRef();
  let [errors, setErrors] = useState({ name: '' })
  let [usersList, setUsersList] = useState([]);
  let [selectedUserId, setSelectedUserId] = useState(null);
  let [sortedUsersList, setSortedUsersList] = useState([]);
  let [currentPage, setCurrentPage] = useState(1);

  let noOfUsersPerPage = 5;

  let fetchUsers = async () => {
    let response = await axios.get('/getUsers');
    setUsersList(response.data.data);
  }

  useEffect(() => {
    fetchUsers();
  }, [])

  let validateInput = (ele) => {
    let newErrors = { ...errors };
    if (ele === 'name') {
      let name = nameInputRef.current.value;
      if (!name) {
        newErrors.name = 'enter the name';
      }
      else if (name.length < 3) {
        newErrors.name = 'enter a valid name';
      }
      else {
        newErrors.name = '';
      }
      setErrors(newErrors);
    }
  }

  let addUserFunction = async () => {
    if (!nameInputRef.current.value) {
      alert('please enter the name')
      return;
    }
    let dataToSend = { name: nameInputRef.current.value }
    let response = await axios.post('/addUser', dataToSend)
    alert(response.data.message);
    fetchUsers();
    nameInputRef.current.value = '';
  }

  let handleSelectedUser = () => {
    let selUserId = selectedUserRef.current.value;
    if (selUserId !== null && selUserId !== '-- select User--') {
      setSelectedUserId(selUserId);
    }
    else {
      alert('select a valid user')
    }
  }

  let claimPointsForSelectedUser = async () => {
    if (!selectedUserId) {
      alert('please select a user to claim points');
      return;
    }
    let response = await axios.put(`/claimPointsAPI/${ selectedUserId }`);
    // Reset the selected user
    setSelectedUserId(null);
    // Reset the select input
    selectedUserRef.current.value = '-- select User--'
    alert(response.data.message);
    setSortedUsersList(response.data.data);
    fetchUsers();
  }

  // Pagination logic: calculate users to show
  let noOfPages = Math.ceil(sortedUsersList.length / noOfUsersPerPage);
  let startIndex = (currentPage - 1) * noOfUsersPerPage;
  let endIndex = startIndex + noOfUsersPerPage;
  let usersToShow = sortedUsersList.slice(startIndex, endIndex);

  return (
    <div className='mainContainer'>
      {/* Select User */}
      <div className='selectAndClaimPointsContainer'>
        <div className='selectUserContainer'>
          <label>Select the user : </label>
          <select onChange={handleSelectedUser} ref={selectedUserRef}>
            <option>-- select User--</option>
            {usersList.length > 0 && usersList.map(user => (
              <option value={user._id} key={user._id}>{user.name}</option>
            ))}
          </select>
        </div>

        {/* Claim Points Button */}
        <div className='claimPointsContainer'>
          <button type='button' onClick={claimPointsForSelectedUser}>Claim Points</button>
        </div>
      </div>

      {/* The list of users */}
      <div className='usersListTableContainer'>
        <h2><u>Users List With Random Points</u></h2>
        <table>
          <thead>
            <tr>
              <th>S.No</th>
              <th>Name</th>
              <th>Points</th>
            </tr>
          </thead>
          <tbody>
            {usersList.length > 0 && usersList.map(user => (
              <tr key={user._id}>
                <td>{usersList.indexOf(user) + 1}</td>
                <td>{user.name}</td>
                <td>{user.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add User Form */}
      <div className='addUserFormContainer'>
        <form action="">
          <fieldset>
            <legend>Add User Form</legend>
            <div>
              <label>User Name :</label>
              <input
                ref={nameInputRef}
                type="text"
                onChange={() => { validateInput('name'); }}
              />
              {errors.name && <span style={{ color: 'red' }}>{errors.name}</span>}
            </div>
            <div>
              <button type='button' onClick={addUserFunction}>Add User</button>
            </div>
          </fieldset>
        </form>
      </div>


      {/* Leader Board */}
      <div className='leaderBoardContainer'>
        <table>
          <caption><u>Leader Board</u></caption>
          <thead>
            <tr>
              <th><u>Name</u></th>
              <th><u>Total Points</u></th>
              <th><u>Rank</u></th>
            </tr>
          </thead>
          <tbody>
            {usersToShow.map((user, i) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.points}</td>
                <td>{startIndex + i + 1}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Buttons */}
      <div style={{ marginTop: '1px' }}>
        {Array.from({ length: noOfPages }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setCurrentPage(i + 1)}
            style={{
              margin: '5px',
              backgroundColor: currentPage === i + 1 ? 'blue' : 'white',
              color: currentPage === i + 1 ? 'white' : 'black'
            }}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  )
}

export default HomePage
