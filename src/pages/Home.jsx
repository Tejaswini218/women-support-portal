import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={styles.container}>
      <nav style={styles.navbar}>
        <h2>Women Support Portal</h2>
        <div>
          <Link to="/" style={styles.navLink}>Home</Link>
          <Link to="/resources" style={styles.navLink}>Resources</Link>
          <Link to="/admin/login" style={styles.navLink}>Admin Login</Link>
        </div>
      </nav>

      <section style={styles.hero}>
        <h1>Welcome to Women Support Portal</h1>
        <h2>Your Rights, Your Safety, Your Empowerment</h2>
        <p>
          A platform dedicated to supporting women through legal awareness,
          safety information, education and helpful resources.
        </p>
        <Link to="/resources" style={styles.button}>
          Explore Resources
        </Link>
      </section>

      <section style={styles.about}>
        <h2>About Us</h2>
        <p>
          Our Women Support Portal provides useful information about women's
          rights, safety, education, health awareness and support services.
          Our aim is to empower women with knowledge and resources.
        </p>
      </section>

      <section style={styles.features}>
        <h2>Our Services</h2>
        <div style={styles.cards}>
          <div style={styles.card}>
            <h3>Legal Rights</h3>
            <p>Learn about women's legal rights and protections.</p>
          </div>
          <div style={styles.card}>
            <h3>Safety Awareness</h3>
            <p>Find information about personal safety and support.</p>
          </div>
          <div style={styles.card}>
            <h3>Education</h3>
            <p>Explore educational opportunities and useful guidance.</p>
          </div>
        </div>
      </section>

      <footer style={styles.footer}>
        <p>© 2026 Women Support Portal | Empowering Women</p>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    color: "#333",
    margin: 0
  },
  navbar: {
    backgroundColor: "#7b1fa2",
    color: "white",
    padding: "15px 25px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap"
  },
  navLink: {
    color: "white",
    margin: "0 10px",
    textDecoration: "none"
  },
  hero: {
    backgroundColor: "#f3e5f5",
    textAlign: "center",
    padding: "65px 20px"
  },
  button: {
    display: "inline-block",
    backgroundColor: "#7b1fa2",
    color: "white",
    padding: "12px 22px",
    textDecoration: "none",
    borderRadius: "6px",
    marginTop: "15px"
  },
  about: {
    textAlign: "center",
    padding: "35px 20px"
  },
  features: {
    backgroundColor: "#faf5fc",
    textAlign: "center",
    padding: "35px 20px"
  },
  cards: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap"
  },
  card: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    width: "220px",
    boxShadow: "0 2px 8px #ddd"
  },
  footer: {
    backgroundColor: "#7b1fa2",
    color: "white",
    textAlign: "center",
    padding: "15px"
  }
};

export default Home;