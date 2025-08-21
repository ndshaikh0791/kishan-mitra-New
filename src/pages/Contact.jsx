import React, { useState, useEffect } from "react";
import "./Contact.css";

const bgImages = [
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1581579438747-104c53d7fbc4?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1600&q=80",
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "", phone: "" });
  const [sent, setSent] = useState(false);
  const [bg, setBg] = useState(bgImages[0]);

  // background change every 5 s
  useEffect(() => {
    const timer = setInterval(() => {
      setBg(bgImages[Math.floor(Math.random() * bgImages.length)]);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setForm({ name: "", email: "", message: "", phone: "" });
      setSent(false);
    }, 4000);
  };

  return (
    <main className="contact-live-bg" style={{ backgroundImage: `url(${bg})` }}>
      <div className="overlay"></div>

      <div className="center-card">
        <h2>संपर्क करें</h2>

        {sent && (
          <div className="alert alert-success text-center mb-3">
            ✅ आपकी जानकारी हम तक पहुँच गई है!
          </div>
        )}

        <form onSubmit={handleSubmit} className="contact-form">
          <input name="name" value={form.name} onChange={handleChange} placeholder="नाम" required />
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="ई-मेल" required />
          <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="फोन" required />
          <textarea name="message" value={form.message} onChange={handleChange} placeholder="संदेश" rows="3" required />
          <button type="submit" className="btn-3d">भेजें</button>
        </form>

        <div className="quick-links">
          <a href="tel:+912012345678" className="btn btn-outline-light me-2">
            📞 +91-20-12345678
          </a>
          <a href="mailto:info@kisan-mitra.in" className="btn btn-outline-light">
            📧 info@kisan-mitra.in
          </a>
        </div>
      </div>
    </main>
  );
}