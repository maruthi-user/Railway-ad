import React from "react";
import "./App.css";

function App() {
  return (
    <div className="ad-container">
      <h1>🚆 Indian Railways</h1>
      <h2>Journey Beyond Limits</h2>

      {/* Main Background / Hero Image */}
      <img
        src="https://images.unsplash.com/photo-1676304437086-ad9db3b3df66?fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE5fHx8ZW58MHx8fHx8&ixlib=rb-4.1.0&q=60&w=3000"
        alt="Train on Tracks"
        className="hero-img"
      />

      <p>
        Explore the beauty of India while traveling in comfort.
        From high-speed trains to unforgettable scenic journeys,
        Indian Railways brings you closer to your dreams.
      </p>

      {/* Secondary/Feature Image */}
      <img
        src="https://i.pinimg.com/736x/56/9f/e7/569fe7875883cc90a883c0c2e1d8cad7.jpg"
        alt="Train Closeup"
        className="feature-img"
      />

      <ul>
        <li>✔ Safe & Comfortable Travel</li>
        <li>✔ Easy Online Booking</li>
        <li>✔ Unmatched Connectivity</li>
        <li>✔ Gorgeous Scenic Routes</li>
      </ul>

      <button onClick={() => alert("Book Your Ticket Now 🚆")}>
        Book Your Ticket
      </button>
    </div>
  );
}

export default App;
