import React from "react";
import { useGetUsersQuery } from "../redux/apiSlice";

const UsersPage=React.memo(()=>{
    const {data:users=[],isLoading,error}=useGetUsersQuery();

    if (isLoading) return <p>Loading.....</p>
    if (error) return <p>Failed to fetch users.....</p>

     return (
    <div className="users-container">
      <h2>Users</h2>
      <ul className="users-list">
        {users.map(user => (
          <li key={user.id} className="user-card">
            <strong>{user.name}</strong> - <span>{user.email}</span>
          </li>
        ))}
      </ul>
    </div>
  );
})

export default UsersPage;