import { useParams } from "react-router-dom";

function DoctorDetails() {
  const { id } = useParams();

  const doctors = [
    {
      id: 1,
      name: "Dr. Rajesh Kumar",
      specialization: "Cardiologist",
      experience: "10 Years",
      qualification: "MBBS, MD Cardiology",
    },
    {
      id: 2,
      name: "Dr. Priya Sharma",
      specialization: "Neurologist",
      experience: "8 Years",
      qualification: "MBBS, DM Neurology",
    },
    {
      id: 3,
      name: "Dr. Arun Kumar",
      specialization: "Nephrologist",
      experience: "12 Years",
      qualification: "MBBS, DM Nephrology",
    },
    {
      id: 4,
      name: "Dr. Sneha Reddy",
      specialization: "Gastroenterologist",
      experience: "7 Years",
      qualification: "MBBS, DM Gastroenterology",
    },
    {
      id: 5,
      name: "Dr. Vikram",
      specialization: "Orthopedic Surgeon",
      experience: "9 Years",
      qualification: "MBBS, MS Orthopedics",
    },
    {
      id: 6,
      name: "Dr. Meena",
      specialization: "Hematologist",
      experience: "11 Years",
      qualification: "MBBS, MD Hematology",
    },
  ];

  const doctor = doctors.find(
    (doc) => doc.id === Number(id)
  );

  return (
    <div className="container">
      <h1>Doctor Details</h1>

      <h2>{doctor.name}</h2>

      <p>
        <strong>Specialization:</strong>{" "}
        {doctor.specialization}
      </p>

      <p>
        <strong>Experience:</strong>{" "}
        {doctor.experience}
      </p>

      <p>
        <strong>Qualification:</strong>{" "}
        {doctor.qualification}
      </p>
    </div>
  );
}

export default DoctorDetails;