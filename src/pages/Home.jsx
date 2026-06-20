function Home() {
  return (
    <div className="home">

      <section className="hero">
        <div className="hero-content">
          <h1>MediCare Hospital</h1>

          <p>
            Advanced Healthcare Services with
            Experienced Doctors and Modern Technology.
          </p>

          <button>Book Appointment</button>
        </div>
      </section>

      <section className="stats">
        <div className="stat-card">
          <h2>150+</h2>
          <p>Expert Doctors</p>
        </div>

        <div className="stat-card">
          <h2>50,000+</h2>
          <p>Patients Treated</p>
        </div>

        <div className="stat-card">
          <h2>24/7</h2>
          <p>Emergency Service</p>
        </div>

        <div className="stat-card">
          <h2>6+</h2>
          <p>Departments</p>
        </div>
      </section>

      <section className="about-section">
        <h2>Why Choose Us?</h2>

        <div className="cards">
          <div className="card">
            <h3>Expert Doctors</h3>
            <p>
              Highly qualified specialists with years
              of experience.
            </p>
          </div>

          <div className="card">
            <h3>Advanced Equipment</h3>
            <p>
              Latest medical technology for better care.
            </p>
          </div>

          <div className="card">
            <h3>24/7 Emergency</h3>
            <p>
              Emergency support available all day.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;