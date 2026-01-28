// src/pages/Home.js
import React from "react";
import homeImg from "../assets/images/home.jpg"; // import image

function Home() {
  return (
    <div style={container(homeImg)}>
      <div style={overlay}>
        <h1 style={{ ...title, animation: "fadeUp 1s ease" }}>Welcome to Udupi</h1>
        <p style={{ ...subtitle, animation: "fadeUp 1.5s ease" }}>
          Discover Food, Places & Culture
        </p>
      </div>

      <style>
        {`
          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
}

const container = (img) => ({
  backgroundImage: `url(${img})`, // use imported image
  backgroundSize: "cover",
  backgroundPosition: "center",
  height: "100vh",
});

const overlay = {
  backgroundColor: "rgba(0,0,0,0.55)",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  color: "white",
  textAlign: "center",
};

const title = { fontSize: "64px" };
const subtitle = { fontSize: "22px" };

export default Home;
