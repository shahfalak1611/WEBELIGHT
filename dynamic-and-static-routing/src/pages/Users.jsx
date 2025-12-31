import { Link } from "react-router-dom";

function Users() {
  const users = [
    { id: 1, name: "Amit" },
    { id: 2, name: "Neha" },
    { id: 3, name: "Rahul" },
  ];

  return (
    <div>
      <h2>Users List</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            <Link to={`/users/${user.id}`}>{user.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Users;
