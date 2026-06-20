import { useEffect, useState } from "react";

function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const storedAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];

    setAppointments(storedAppointments);
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "appointments",
      JSON.stringify(appointments)
    );
  }, [appointments]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !age || !doctor || !date) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {
      const updatedAppointments = appointments.map((item) =>
        item.id === editId
          ? {
              ...item,
              name,
              age,
              doctor,
              date,
            }
          : item
      );

      setAppointments(updatedAppointments);
      setEditId(null);
    } else {
      const newAppointment = {
        id: Date.now(),
        name,
        age,
        doctor,
        date,
      };

      setAppointments([...appointments, newAppointment]);
    }

    setName("");
    setAge("");
    setDoctor("");
    setDate("");
  };

  const handleDelete = (id) => {
    const filteredData = appointments.filter(
      (item) => item.id !== id
    );

    setAppointments(filteredData);
  };

  const handleEdit = (appointment) => {
    setEditId(appointment.id);

    setName(appointment.name);
    setAge(appointment.age);
    setDoctor(appointment.doctor);
    setDate(appointment.date);
  };

  return (
    <div className="container">
      <h1>Book Appointment</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Patient Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br />
        <br />

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Doctor Name"
          value={doctor}
          onChange={(e) => setDoctor(e.target.value)}
        />

        <br />
        <br />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <br />
        <br />

        <button>
          {editId ? "Update Appointment" : "Book Appointment"}
        </button>
      </form>

      <hr />

      <h2>Appointment List</h2>

      {appointments.length === 0 ? (
        <p>No Appointments Found</p>
      ) : (
        appointments.map((appointment) => (
          <div
            key={appointment.id}
            className="appointment-card"
          >
            <h3>{appointment.name}</h3>

            <p>Age: {appointment.age}</p>

            <p>Doctor: {appointment.doctor}</p>

            <p>Date: {appointment.date}</p>

            <button
              onClick={() => handleEdit(appointment)}
            >
              Edit
            </button>

            <button
              onClick={() =>
                handleDelete(appointment.id)
              }
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Appointments;