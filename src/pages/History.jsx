import React, { useEffect } from "react";
import "./History.css";

const events = [
  { year: "1993", title: "पहला KISAN शो", desc: "50 स्टॉल से शुरुआत।", img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80" },
  { year: "2000", title: "राष्ट्रीय स्तर पर", desc: "500 स्टॉल, 1 लाख विज़िटर।", img: "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&w=800&q=80" },
  { year: "2010", title: "टेक पैविलियन", desc: "AI व IoT डेमो जोन।", img: "https://images.unsplash.com/photo-1581579438747-104c53d7fbc4?auto=format&fit=crop&w=800&q=80" },
  { year: "2020", title: "हाइब्रिड एडिशन", desc: "ऑनलाइन + ऑफ़लाइन।", img: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80" },
  { year: "2025", title: "एशिया का सबसे बड़ा", desc: "1000+ स्टॉल, 2 लाख+ क्राउड।", img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80" },
];

const History = () => {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (e) => e.forEach((i) => i.target.classList.toggle("in", i.isIntersecting)),
      { threshold: 0.3 }
    );
    document.querySelectorAll(".timeline-item").forEach((el) => obs.observe(el));
  }, []);

  return (
    <main className="history-real">
      <header className="hero">
        <h1>इतिहास</h1>
        <p>30+ साल की कृषि क्रांति की यात्रा</p>
      </header>

      <section className="timeline">
        {events.map((e, i) => (
          <div key={i} className="timeline-item">
            <div className="year">{e.year}</div>
            <img src={e.img} alt={e.title} />
            <div className="content">
              <h3>{e.title}</h3>
              <p>{e.desc}</p>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
};

export default History;