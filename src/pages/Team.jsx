import React from "react";
import "./Team.css";

const members = [
  { name: "राम प्रसाद", role: "किसान सलाहकार", avatar: "https://i.pravatar.cc/150?1" },
  { name: "सीता देवी", role: "ऑर्गेनिक एक्सपर्ट", avatar: "https://i.pravatar.cc/150?2" },
  { name: "अनिल कुमार", role: "ड्रोन ट्रेनर", avatar: "https://i.pravatar.cc/150?3" },
  { name: "प्रिया यादव", role: "सोशल मीडिया किसान", avatar: "https://i.pravatar.cc/150?4" },
];

const Team = () => (
  <main className="simple-team">
    <h1>हमारी किसान-टीम</h1>
    <div className="cards">
      {members.map((m, i) => (
        <div key={i} className="card">
          <img src={m.avatar} alt={m.name} />
          <h3>{m.name}</h3>
          <p>{m.role}</p>
        </div>
      ))}
    </div>
  </main>
);

export default Team;