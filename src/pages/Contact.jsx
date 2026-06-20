import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.message
    ) {
      alert("Please fill all fields");
      return;
    }

    alert("Message Sent Successfully");

    setForm({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <div className="container">
      <h1>Contact Us</h1>

      <div className="contact-box">
        <p>📞 +91 9876543210</p>
        <p>✉️ info@medicarehospital.com</p>
        <p>📍 Chennai, Tamil Nadu</p>
      </div>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
        />

        <textarea
          rows="4"
          name="message"
          placeholder="Enter Message"
          value={form.message}
          onChange={handleChange}
        ></textarea>

        <button>Send Message</button>
      </form>
    </div>
  );
}

export default Contact;