import { Link, useSearchParams } from "react-router-dom";
import { useRef } from "react";

function Doctors() {
  const searchRef = useRef();

  const [searchParams, setSearchParams] =
    useSearchParams();

  const specialization =
    searchParams.get("specialization");

  const doctors = [
    {
      id: 1,
      name: "Dr. Rajesh Kumar",
      specialization: "Cardiologist",
      experience: "10 Years",
    },
    {
      id: 2,
      name: "Dr. Priya Sharma",
      specialization: "Neurologist",
      experience: "8 Years",
    },
    {
      id: 3,
      name: "Dr. Arun Kumar",
      specialization: "Nephrologist",
      experience: "12 Years",
    },
    {
      id: 4,
      name: "Dr. Sneha Reddy",
      specialization: "Gastroenterologist",
      experience: "7 Years",
    },
    {
      id: 5,
      name: "Dr. Vikram",
      specialization: "Orthopedic Surgeon",
      experience: "9 Years",
    },
    {
      id: 6,
      name: "Dr. Meena",
      specialization: "Hematologist",
      experience: "11 Years",
    },
  ];

  const filteredDoctors = specialization
    ? doctors.filter(
        (doctor) =>
          doctor.specialization === specialization
      )
    : doctors;

  return (
    <div className="container">
      <h1>Our Doctors</h1>

      {/* useSearchParams */}

      <div
        style={{
          marginBottom: "20px",
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
        }}
      >
        <button
          onClick={() =>
            setSearchParams({
              specialization:
                "Cardiologist",
            })
          }
        >
          Cardiologist
        </button>

        <button
          onClick={() =>
            setSearchParams({
              specialization:
                "Neurologist",
            })
          }
        >
          Neurologist
        </button>

        <button
          onClick={() =>
            setSearchParams({
              specialization:
                "Nephrologist",
            })
          }
        >
          Nephrologist
        </button>

        <button
          onClick={() =>
            setSearchParams({})
          }
        >
          All Doctors
        </button>
      </div>

      {/* useRef */}

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          ref={searchRef}
          placeholder="Search Doctor"
        />

        <button
          onClick={() =>
            alert(
              `Searching for: ${searchRef.current.value}`
            )
          }
        >
          Search
        </button>
      </div>

      {/* List Rendering */}

      {filteredDoctors.map((doctor) => (
        <div
          className="doctor-card"
          key={doctor.id}
        >
          <h3>{doctor.name}</h3>

          <p>
            <strong>Specialization:</strong>{" "}
            {doctor.specialization}
          </p>

          <p>
            <strong>Experience:</strong>{" "}
            {doctor.experience}
          </p>

          <Link
            to={`/doctor/${doctor.id}`}
          >
            View Details
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Doctors;