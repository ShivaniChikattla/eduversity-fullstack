import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Courses from "./pages/Courses";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <Router>
      <nav style={styles.nav}>
        <h2 style={styles.logo}>Eduversity</h2>
        <div>
          <Link to="/" style={styles.link}>Home</Link>
          <Link to="/contact" style={styles.link}>Contact</Link>
        </div>
      </nav>

      <div style={styles.container}>
        <Routes>
          <Route path="/" element={<Courses />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

const styles = {
  nav: {
    backgroundColor: "#2c3e50",
    padding: "10px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    color: "white",
    margin: 0,
  },
  link: {
    color: "white",
    marginLeft: "15px",
    textDecoration: "none",
    fontWeight: "bold",
  },
  container: {
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  }
};
