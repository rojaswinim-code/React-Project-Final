import { Link, Outlet } from "react-router-dom";

function Services() {
  return (
    <div className="container">
      <h1>Our Services</h1>

      <div className="service-links">
        <Link to="cardiology">Cardiology</Link>
        <Link to="nephrology">Nephrology</Link>
        <Link to="gastroenterology">Gastroenterology</Link>
        <Link to="neurology">Neurology</Link>
        <Link to="orthopedics">Orthopedics</Link>
        <Link to="hematology">Hematology</Link>
      </div>

      <hr />

      <Outlet />
    </div>
  );
}

export default Services;