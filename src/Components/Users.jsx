import { useSearchParams } from "react-router-dom";

function Users() {
  const users = [
    { id: 1, name: "Roja", email: "roja@gmail.com", city: "Hyderabad", role: "Developer" },
    { id: 2, name: "Hari", email: "hari@gmail.com", city: "Chennai", role: "Manager" },
    { id: 3, name: "Lavanya", email: "lavanya@gmail.com", city: "Bangalore", role: "Designer" },
    { id: 4, name: "Aswini", email: "aswini@gmail.com", city: "Delhi", role: "Tester" },
    { id: 5, name: "Nithya", email: "nithya@gmail.com", city: "Pune", role: "Developer" },
    { id: 6, name: "Alex", email: "alex@gmail.com", city: "Bangalore", role: "Tester" },
    { id: 7, name: "Vinay", email: "vinay@gmail.com", city: "Kolkata", role: "Developer" },
    { id: 8, name: "Emma", email: "emma@gmail.com", city: "Jaipur", role: "Manager" },
    { id: 9, name: "Sophia", email: "sophia@gmail.com", city: "Lucknow", role: "Designer" },
    { id: 10, name: "Pooja", email: "pooja@gmail.com", city: "Noida", role: "Tester" },
    { id: 11, name: "Mahesh", email: "mahesh@gmail.com", city: "Bhopal", role: "Developer" },
    { id: 12, name: "Bhargav", email: "bhargav@gmail.com", city: "Nellore", role: "Manager" },
    { id: 13, name: "Pavan", email: "pavan@gmail.com", city: "Nagpur", role: "Designer" },
    { id: 14, name: "Vamsi", email: "vamsi@gmail.com", city: "Surat", role: "Tester" },
    { id: 15, name: "Latha", email: "latha@gmail.com", city: "Vizag", role: "Developer" },
    { id: 16, name: "Mahi", email: "mahi@gmail.com", city: "Indore", role: "Manager" },
    { id: 17, name: "Sindu", email: "sindu@gmail.com", city: "Mysore", role: "Designer" },
    { id: 18, name: "Charlotte", email: "charlotte@gmail.com", city: "Warangal", role: "Tester" },
    { id: 19, name: "Bharath", email: "bharath@gmail.com", city: "Guntur", role: "Developer" },
    { id: 20, name: "Alekhya", email: "alekhya@gmail.com", city: "Nellore", role: "Manager" },
  ];

  const [searchParams, setSearchParams] = useSearchParams();

  const currentPage = Number(searchParams.get("page")) || 1;

  const recordsPerPage = 5;
  const totalPages = Math.ceil(users.length / recordsPerPage);

  const startIndex = (currentPage - 1) * recordsPerPage;
  const currentUsers = users.slice(
    startIndex,
    startIndex + recordsPerPage
  );

  const handlePrevious = () => {
    if (currentPage > 1) {
      setSearchParams({ page: currentPage - 1 });
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setSearchParams({ page: currentPage + 1 });
    }
  };

  return (
    <div className="container">
      <h1>Users List</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>City</th>
            <th>Role</th>
          </tr>
        </thead>

        <tbody>
          {currentUsers.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.city}</td>
              <td>{user.role}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />

      <button
        onClick={handlePrevious}
        disabled={currentPage === 1}
      >
        Previous
      </button>

      <span style={{ margin: "0 10px" }}>
        Page {currentPage} of {totalPages}
      </span>

      <button
        onClick={handleNext}
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  );
}

export default Users;