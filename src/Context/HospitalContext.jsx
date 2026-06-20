import { useContext } from "react";
import { HospitalContext } from "../context/HospitalContext";

function Home() {
  const { hospitalName } = useContext(HospitalContext);

  return (
    <div className="container">
      <div className="hero">
        <h1>{hospitalName}</h1>

        <p>
          Quality Healthcare with Advanced Technology
          and Experienced Doctors.
        </p>

        <br />

        <h3>Departments Available</h3>

        <p>
          Cardiology | Nephrology |
          Gastroenterology | Neurology |
          Orthopedics | Hematology
        </p>
      </div>
    </div>
  );
}

export default Home;