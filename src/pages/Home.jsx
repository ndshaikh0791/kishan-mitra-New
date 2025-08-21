import React, { useEffect } from "react";
import "./Home.css";

const Footer = () => (
  <footer className="footer">
    <div className="footer-top">
      <div>
        <h4>KISAN Mitra</h4>
        <p>
          India’s largest agri-exhibition bringing together farmers, innovators
          & industry.
        </p>
      </div>
      <div>
        <h4>Quick Links</h4>
        <ul>
          <li>
            <a href="/about">About</a>
          </li>
          <li>
            <a href="/visitor">Visitor Guide</a>
          </li>
          <li>
            <a href="/exhibitor">Exhibit</a>
          </li>
          <li>
            <a href="/contact">Contact</a>
          </li>
        </ul>
      </div>
      <div>
        <h4>Follow Us</h4>
        <div className="social">
          <a href="#">Facebook</a>
          <a href="#">Twitter</a>
          <a href="#">Instagram</a>
          <a href="#">LinkedIn</a>
        </div>
      </div>
      <div>
        <h4>Newsletter</h4>
        <input type="email" placeholder="Your email" />
        <button>Subscribe</button>
      </div>
    </div>
    <div className="footer-bottom">
      © 2025 KISAN Agri Show | Crafted with 🌱
    </div>
  </footer>
);

const Home = () => {
  useEffect(() => {
    // scroll-reveal
    const obs = new IntersectionObserver(
      (e) => e.forEach((i) => i.target.classList.toggle("in", i.isIntersecting)),
      { threshold: 0.2 }
    );
    document.querySelectorAll(".card-ani").forEach((el) => obs.observe(el));
    // video fallback
    const v = document.querySelector(".hero-vid");
    if (v) v.onerror = () => (v.style.display = "none");
  }, []);

  const cards = [
    { title: "उदय", desc: "Explore & Experiment", color: "card-1" },
    { title: "उद्यम", desc: "Entrepreneurship+", color: "card-2" },
    { title: "संपदा", desc: "Prosperity", color: "card-3" },
    { title: "प्रगती", desc: "Empowering Agri", color: "card-4" },
    { title: "स्पार्क", desc: "Innovation Hub", color: "card-5" },
    { title: "स्मार्ट", desc: "Tech Showcase", color: "card-6" },
    { title: "ग्रीन", desc: "Sustainability", color: "card-7" },
    { title: "ऑटो", desc: "Farm Machinery", color: "card-8" },
    // { title: "ग्राम विकास", desc: "Rural Uplift", color: "card-9" },
  ];

  return (
    <main className="kisan-home">
      {/* HERO */}
      <section className="hero">
        <video
          className="hero-vid"
          autoPlay
          muted
          loop
          playsInline
          poster="https://picsum.photos/1600/900"
        >
          <source
            src="https://pune.kisan.in/wp-content/uploads/2023/06/kisan-showreel.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
        <div className="hero-overlay">
          <h1>KISAN Agri Show 2025</h1>
          <p>10 – 14 Dec • Pune • India’s Largest Agri Expo</p>
          <button className="btn-primary">Register Free</button>
        </div>
      </section>

      {/* 9 CARDS with unique animations */}
      <section className="pavilions">
        <h2>Explore 9 Pavilions</h2>
        <div className="cards-wrapper">
          {cards.map((c, i) => (
            <div key={i} className={`card-ani ${c.color}`}>
              <div className="card-inner">
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <button>Know More</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </main>
  );
};

export default Home;