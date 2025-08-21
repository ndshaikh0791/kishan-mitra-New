import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Visitor from "./pages/Visitor";
import Exhibitor from "./pages/Exhibitor";
import Contact from "./pages/Contact";
import Careers from "./pages/Careers";
import History from "./pages/History";
import Team from "./pages/Team";
import Mission from "./pages/Mission";
import VisitorGuide from "./pages/VisitorGuide";
import Tickets from "./pages/Tickets";
import Register from "./pages/Register";
import Rules from "./pages/Rules";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/about/history" element={<History />} />
        <Route path="/about/Team" element={<Team />} />
        <Route path="/about/Mission" element={<Mission />} />
        <Route path="/visitor" element={<Visitor />} />
        <Route path="/visitor/guide" element={<VisitorGuide />} />
        <Route path="/visitor/tickets" element={<Tickets />} />
        <Route path="/exhibitor" element={<Exhibitor />} />
        <Route path="/exhibitor/register" element={<Register />} />
        <Route path="/exhibitor/rules" element={<Rules />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/careers" element={<Careers />} />
      </Routes>
    </Router>
  );
}

export default App;
