// src/UserList.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './UserList.css'; // Optional: for styling

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    // Fetch users from JSONPlaceholder
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(response => {
        setListOfUser(response.data); // Save data to state
      })
      .catch(error => {
        console.error("Error fetching users:", error);
      });
  }, []); // Empty dependency array = run once on mount

  return (
    <div className="user-list">
      <h1>List of Users</h1>
      {listOfUser.length === 0 ? (
        <p>Loading users...</p>
      ) : (
        <ul>
          {listOfUser.map(user => (
            <li key={user.id}>
              <strong>{user.name}</strong> - {user.email}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserList;
