import React from "react";
import "./Careers.css";

const sections = [
  { title: "Purpose-Driven Work", desc: "Impact millions of farmers & ecosystem." },
  { title: "Growth & Learning", desc: "Hands-on experience & career growth." },
  { title: "Collaborative Culture", desc: "Cross-functional teamwork." },
];

const employees = [
  { name: "Nagendra P Bandaru", role: "Managing Partner, Tech Services" },
  { name: "Jasjit Singh", role: "Managing Partner, BPS" },
  { name: "Meeta Bedi", role: "VP, Human Resources" },
];

export default function WiproCareers() {
  return (
    <main className="wipro-careers">
      {/* Hero */}
      <header className="hero">
        <h1>Our reinvention starts with you.</h1>
        <p>An opportunity to reinvent your world.</p>
        <button className="btn-ghost">Register Now</button>
      </header>

      {/* What we offer */}
      <section className="section">
        <h2>What we offer</h2>
        <div className="card-grid">
          {sections.map((s, idx) => (
            <div key={idx} className="card">
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Early Careers */}
      <section className="section">
        <h2>Early Careers</h2>
        <p>Start your journey with us.</p>
        <button className="btn-ghost">Apply Now</button>
      </section>

      {/* Experienced */}
      <section className="section">
        <h2>Experienced Professionals</h2>
        <p>Bring your expertise to elevate us.</p>
        <button className="btn-ghost">Apply Now</button>
      </section>

      {/* Why we do it */}
      <section className="section">
        <h2>Why We Do It</h2>
        <p>Because we care deeply – create real-world impact together.</p>
      </section>

      {/* Meet our people */}
      <section className="section">
        <h2>Meet our people</h2>
        <div className="people-grid">
          {employees.map((e, idx) => (
            <div key={idx} className="person">
              <h4>{e.name}</h4>
              <p>{e.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-3d">
  <div className="footer-logo-3d">
    <svg width="70" height="70" viewBox="0 0 100 100" className="logo-3d">
      <circle cx="50" cy="50" r="45" fill="#76ff03" />
      <text x="50" y="55" textAnchor="middle" fontSize="30" fill="#fff">
        🌱
      </text>
      <text x="50" y="90" textAnchor="middle" fontSize="12" fill="#fff">
        Kishan-Mitra
      </text>
    </svg>
  </div>

  <div className="footer-links">
    <a href="tel:+912012345678">📞 +91-20-12345678</a>
    <a href="mailto:info@kisan-mitra.in">📧 info@kisan-mitra.in</a>
  </div>

  <div className="social-3d">
    <a href="https://facebook.com" className="icon-3d">📘</a>
    <a href="https://twitter.com" className="icon-3d">🐦</a>
    <a href="https://wa.me/+912012345678" className="icon-3d">💬</a>
    <a href="https://instagram.com" className="icon-3d">📸</a>
  </div>

  <p>© 2025 Kishan-Mitra – Equal Opportunity Employer</p>
</footer>
    </main>
  );
}