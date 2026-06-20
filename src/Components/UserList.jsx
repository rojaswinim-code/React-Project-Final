import { Link } from "react-router-dom";
import users from "../assets/Data/Users";

function UserList() {
  return (
    <div className="container">
      <h1>User List</h1>

      <div className="user-list">
        {users.map((user) => (
          <Link
            key={user.id}
            to={`/user/${user.id}`}
            className="user-card"
          >
            {user.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default UserList;