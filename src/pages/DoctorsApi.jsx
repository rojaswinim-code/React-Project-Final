import useFetchDoctors from "../hooks/useFetchDoctors";

function DoctorsApi() {
  const doctors = useFetchDoctors();

  return (
    <div className="container">
      <h1>Doctors API Data</h1>

      {doctors.map((doctor) => (
        <div
          key={doctor.id}
          className="doctor-card"
        >
          <h3>{doctor.name}</h3>
          <p>{doctor.email}</p>
          <p>{doctor.phone}</p>
        </div>
      ))}
    </div>
  );
}

export default DoctorsApi;