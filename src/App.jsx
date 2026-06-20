import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import "./App.css";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Doctors from "./pages/Doctors";
import DoctorDetails from "./pages/DoctorDetails";
import Services from "./pages/Services";

import Cardiology from "./pages/Cardiology";
import Nephrology from "./pages/Nephrology";
import Gastroenterology from "./pages/Gastroenterology";
import Neurology from "./pages/Neurology";
import Orthopedics from "./pages/Orthopedics";
import Hematology from "./pages/Hematology";

import Appointments from "./pages/Appointments";
import Contact from "./pages/Contact";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/doctor/:id" element={<DoctorDetails />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Nested Routing */}
        <Route path="/services" element={<Services />}>
          <Route path="cardiology" element={<Cardiology />} />
          <Route path="nephrology" element={<Nephrology />} />
          <Route
            path="gastroenterology"
            element={<Gastroenterology />}
          />
          <Route path="neurology" element={<Neurology />} />
          <Route path="orthopedics" element={<Orthopedics />} />
          <Route path="hematology" element={<Hematology />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;