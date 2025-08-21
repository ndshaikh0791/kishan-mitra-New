import React, { useState } from "react";
import "./Tickets.css";

const tickets = [
  { type: "सामान्य", price: "₹0", color: "green" },
  { type: "वीआईपी", price: "₹299", color: "gold" },
  { type: "ग्रुप (4)", price: "₹999", color: "blue" },
];

const Tickets = () => {
  const [dark, setDark] = useState(false);

  return (
    <main className={`tickets-page ${dark ? "dark" : ""}`}>
      <button className="theme-toggle" onClick={() => setDark(!dark)}>
        {dark ? "☀️" : "🌙"}
      </button>

      <header className="hero">
        <h1>टिकट्स</h1>
        <p> हॉलोग्राफ़िक टिकट – स्कैन करें और एंटर करें</p>
      </header>

      <section className="ticket-grid">
        {tickets.map((t, i) => (
          <div key={i} className="ticket-card">
            <div className={`ticket-front ${t.color}`}>
              <h2>{t.type}</h2>
              <span className="price">{t.price}</span>
            </div>
            <div className={`ticket-back ${t.color}`}>
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://kisan.in/ticket/${t.type}`}
                alt="QR"
              />
              <p>स्कैन करें</p>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
};

export default Tickets;