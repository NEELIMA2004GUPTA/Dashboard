import React from "react";

const UserFilter=React.memo(({users,onFilter})=>{
    return (
        <select onChange={(e)=>onFilter(e.target.value)}>
            <option value="">All Users</option>
            {users.map(user=>(
                <option key={user.id} value={user.id}>{user.name}</option>
            ))}
        </select>
    )
})

export default UserFilter;