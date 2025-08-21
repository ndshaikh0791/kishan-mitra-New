import React from "react";
import "./Mission.css";

const missions = [
  { title: "टेक्नोलॉजी पहुँच",   desc: "हर किसान तक नई तकनीक पहुँचाना।" },
  { title: "संपर्क बढ़ाना",     desc: "किसान व बाज़ार के बीच सीधा लिंक।" },
  { title: "सस्टेनेबल कृषि",   desc: "पृथ्वी-दोस्त खेती को बढ़ावा देना।" },
];

const Mission = () => (
  <main className="mission-page">
    <h1 className="mission-title">हमारा मिशन</h1>

    <div className="mission-grid">
      {missions.map((m, i) => (
        <div key={i} className="mission-card">
          <div className="card-inner">
            <div className="card-front">
              <h3>{m.title}</h3>
            </div>
            <div className="card-back">
              <p>{m.desc}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </main>
);

export default Mission;