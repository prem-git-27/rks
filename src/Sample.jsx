import React, { useState } from "react";
import "./Sample.css";
import "./Sample.js";
import { handleAppointment } from "./Sample.js";

export default function Sample() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");

  const submitForm = (e) => {
    e.preventDefault();
    const response = handleAppointment(name, date);
    setMessage(response);
  };

  return (
    <div className="hospital-container">
      <header className="hospital-header">
        <h1>City Hospital</h1>
        <nav>
          <a href="#">Home</a>
          <a href="#">Departments</a>
          <a href="#">Doctors</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <h2>Your Health, Our Priority</h2>
        <p>Book an appointment with our expert doctors easily.</p>
      </section>

      <section className="appointment-section">
        <h3>Book Appointment</h3>
        <form onSubmit={submitForm}>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
          <button type="submit">Book Now</button>
        </form>
        {message && <p className="response">{message}</p>}
      </section>

      <footer className="hospital-footer">
        <p>© 2025 City Hospital. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
