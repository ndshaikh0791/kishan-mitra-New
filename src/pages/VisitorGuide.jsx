import React, { useState } from "react";
import "./VisitorGuide.css";

const VisitorGuide = () => {
  const [dark, setDark] = useState(false);
  const steps = [
    { icon: "🎫", title: "टिकट बुक करें", desc: "ऑनलाइन या ऑन-स्पॉट, दोनों उपलब्ध।" },
    { icon: "🚌", title: "पहुँचें", desc: "पुणे शहर से १२ किमी, फ्री शटल हर १५ मिनट।" },
    { icon: "🔍", title: "हॉल प्लान देखें", desc: "इंटरएक्टिव मैप में अपना स्टॉल ढूंढें।" },
    { icon: "📱", title: "ऐप डाउनलोड", desc: "लाइव अपडेट, कूपन, नेविगेशन।" },
  ];

  return (
    <main className={`visitor-guide ${dark ? "dark" : ""}`}>
      <button className="theme-toggle" onClick={() => setDark(!dark)}>
        {dark ? "☀️" : "🌙"}
      </button>

      <header className="hero">
        <h1>विज़िटर गाइड</h1>
        <p>सरल चरण – आसान यात्रा</p>
      </header>

      {/* Progress Bar */}
      <div className="progress-bar" style={{ "--scroll": "0" }}></div>

      {/* Steps */}
      <section className="steps">
        {steps.map((s, i) => (
          <div key={i} className="step-card">
            <span className="icon">{s.icon}</span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </section>

      {/* Interactive Map */}
      <section className="map-sec">
        <h2>वेन्यू लोकेशन</h2>
        <div className="map-wrapper">
          <iframe
            title="KISAN Pune"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3780.223!2d73.8567!3d18.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDMxJzEzLjQiTiA3M8KwNTEnMjQuMSJF!5e0!3m2!1sen!2sin"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>

      {/* Download Ticket */}
      <section className="ticket-sec">
        <h2>डिजिटल टिकट</h2>
        <button className="btn-download">📥 PDF डाउनलोड करें</button>
      </section>
    </main>
  );
};

export default VisitorGuide;