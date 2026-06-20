import { useParams } from "react-router-dom";
import users from "../assets/Data/Users";
function UserDetails() {
  const { id } = useParams();

  const user = users.find(
    (u) => u.id === parseInt(id)
  );

  if (!user) {
    return <h2>User Not Found</h2>;
  }

  return (
    <div className="container">
      <h1>User Details</h1>

      <div className="details-card">
        <p><strong>Name:</strong> {user.name}</p>

        <p><strong>Email:</strong> {user.email}</p>

        <p><strong>Phone:</strong> {user.phone}</p>

        <p><strong>Address:</strong> {user.address}</p>

        <p><strong>City:</strong> {user.city}</p>
      </div>
    </div>
  );
}

export default UserDetails;