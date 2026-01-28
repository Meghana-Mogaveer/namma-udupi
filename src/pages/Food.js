// src/pages/Food.js
import React from "react";
import foodImg from "../assets/images/food.jpg";

function Food() {
  return (
    <div style={container(foodImg)}>
      <div style={overlay}>
        <h1 style={{ ...title, animation: "fadeUp 1s ease" }}>Udupi Cuisine</h1>
        <p style={{ ...subtitle, animation: "fadeUp 1.5s ease" }}>
          World Famous Vegetarian Tradition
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
  backgroundImage: `url(${img})`,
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

export default Food;
