
import React, { useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import "./App.css";

const prices = {
  Concert: 1200,
  Movie: 250,
  Comedy: 500,
  Sports: 800
};

function Home() {
  const [name, setName] = useState("");
  const [event, setEvent] = useState("Concert");
  const [tickets, setTickets] = useState(1);

  const navigate = useNavigate();

  const total = prices[event] * Number(tickets);

  function handleBooking(e) {
    e.preventDefault();

    navigate("/confirmation", {
      state: {
        name,
        event,
        tickets,
        total
      }
    });
  }

  return (
    <div className="home">
      <nav className="navbar">
        <h2>🎟️ BookMyShowcase</h2>
        <span>Discover • Book • Enjoy</span>
      </nav>

      <section className="hero">
        <p className="tag">YOUR NEXT EXPERIENCE STARTS HERE</p>
        <h1>Make Every Moment<br />
          <span>Unforgettable.</span>
        </h1>
        <p className="subtitle">
          Find your favorite events and book your tickets
          in just a few clicks.
        </p>
      </section>

      <div className="booking-card">
        <h2>Book Your Tickets</h2>
        <p className="description">
          Fill in your details to reserve your experience.
        </p>

        <form onSubmit={handleBooking}>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Select Event</label>
          <select
            value={event}
            onChange={(e) => setEvent(e.target.value)}
          >
            <option value="Concert">🎵 Concert - ₹1200</option>
            <option value="Movie">🎬 Movie - ₹250</option>
            <option value="Comedy">😂 Comedy - ₹500</option>
            <option value="Sports">🏆 Sports - ₹800</option>
          </select>

          <label>Number of Tickets</label>
          <input
            type="number"
            min="1"
            max="10"
            value={tickets}
            onChange={(e) => setTickets(e.target.value)}
            required
          />

          <div className="price-box">
            <div>
              <span>Price per ticket</span>
              <strong>₹{prices[event]}</strong>
            </div>
            <div>
              <span>Total Amount</span>
              <strong className="total">₹{total}</strong>
            </div>
          </div>

          <button type="submit" className="book-btn">
            Book Tickets →
          </button>
        </form>
      </div>

      <footer>© 2026 BookMyShowcase | All Rights Reserved</footer>
    </div>
  );
}

function Confirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const booking = location.state;

  if (!booking) {
    return (
      <div className="confirmation">
        <h2>No booking details found!</h2>
        <button onClick={() => navigate("/")}>
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="confirmation">
      <div className="success-icon">✓</div>

      <h1>Booking Confirmed!</h1>
      <p className="subtitle">
        Thank you, {booking.name}! Your booking is successful.
      </p>

      <div className="ticket">
        <h2>🎟️ BookMyShowcase</h2>
        <div className="ticket-line"></div>

        <p>Customer Name</p>
        <h3>{booking.name}</h3>

        <p>Event Type</p>
        <h3>{booking.event}</h3>

        <p>Number of Tickets</p>
        <h3>{booking.tickets}</h3>

        <div className="ticket-total">
          <span>Total Amount</span>
          <strong>₹{booking.total}</strong>
        </div>
      </div>

      <button
        className="book-btn"
        onClick={() => navigate("/")}
      >
        Book Another Event
      </button>

      <footer>Enjoy Your Experience! ✨</footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/confirmation" element={<Confirmation />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
