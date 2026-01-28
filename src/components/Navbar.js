import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div style={styles.navbar}>
      <h2 style={styles.logo}>NAMMA UDUPI</h2>
      <div style={styles.links}>
        <Link style={styles.link} to="/">Home</Link>
        <Link style={styles.link} to="/food">Food</Link>
        <Link style={styles.link} to="/places">Places</Link>
      </div>
    </div>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 40px",
    background: "rgba(255,255,255,0.8)"
  },
  logo: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#003366"
  },
  links: {
    display: "flex",
    gap: "30px"
  },
  link: {
    textDecoration: "none",
    fontSize: "18px",
    color: "#003366"
  }
};

export default Navbar;
