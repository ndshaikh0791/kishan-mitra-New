import React, { useState } from "react";
import "./Rules.css";

const ruleSections = [
  { title: "एंट्री नियम", rules: ["वैध टिकट अनिवार्य।", "बैग चेकिंग।", "प्रतिबंधित सामान मना।"], icon: "🎟️" },
  { title: "स्टॉल नियम", rules: ["समय पर सेट-अप।", "ब्रांडिंग गाइड।", "सुरक्षा पालन।"], icon: "🏢" },
  { title: "सुरक्षा नियम", rules: ["फायर सेफ्टी।", "इमरजेंसी 102।", "डॉक्टर टीम।"], icon: "🚨" },
];

const Rules = () => {
  const [openSection, setOpenSection] = useState(null);
  const [dark, setDark] = useState(false);

  const toggleSection = (index) =>
    setOpenSection(openSection === index ? null : index);

  return (
    <main className={`rules-page ${dark ? "dark" : ""}`}>
      <button className="theme-toggle" onClick={() => setDark(!dark)}>
        {dark ? "☀️" : "🌙"}
      </button>

      <header className="hero">
        <h1>नियम व शर्तें</h1>
        <p>सुरक्षित व सुव्यवस्थित अनुभव</p>
      </header>

      <section className="rules-grid">
        {ruleSections.map((sec, idx) => (
          <div
            key={idx}
            className="rule-card"
            style={{ "--delay": `${idx * 0.15}s` }}
            onClick={() => toggleSection(idx)}
          >
            <div className="front">
              <span className="icon">{sec.icon}</span>
              <h3>{sec.title}</h3>
            </div>
            <div className={`back ${openSection === idx ? "open" : ""}`}>
              <ul>
                {sec.rules.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
};

export default Rules;