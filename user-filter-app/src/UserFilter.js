import React, { useState } from "react";
import users from "./data";

function UserFilter() {
  
  const [filters, setFilters] = useState({
    user: false,
    admin: false,
    guest: false,
  });

  // Handle checkbox toggle for each user type
  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setFilters(prev => ({ ...prev, [name]: checked }));
  };

  // Filter users based on selected types
  const filteredUsers = users.filter(user => filters[user.type]);

  return (
    <div className="filter-container">
      <h2>User Type Filter</h2>
      <div className="checkbox-group">
        <label>
          <input
            type="checkbox"
            name="user"
            checked={filters.user}
            onChange={handleCheckboxChange}
          />
          User
        </label>
        <label>
          <input
            type="checkbox"
            name="admin"
            checked={filters.admin}
            onChange={handleCheckboxChange}
          />
          Admin
        </label>
        <label>
          <input
            type="checkbox"
            name="guest"
            checked={filters.guest}
            onChange={handleCheckboxChange}
          />
          Guest
        </label>
      </div>

      <h3>Filtered Users</h3>
      {filteredUsers.length === 0 ? (
        <p>No users selected.</p>
      ) : (
        <ul className="user-list">
          {filteredUsers.map(user => (
            <li key={user.id} className="user-item">{user.name} - <span className="user-type">{user.type}</span></li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default UserFilter;
