import React from "react";

function Hero({ onStart }) {
  return (
    <div style={{
      background: "linear-gradient(to right, #4CAF50, #2e7d32)",
      color: "white",
      padding: "60px",
      textAlign: "center"
    }}>
      <h1>Decentralized Crowdfunding</h1>
      <p>Raise funds transparently using Blockchain</p>

      <button onClick={onStart} style={{
        marginTop: "20px",
        padding: "10px 20px",
        background: "white",
        color: "#2e7d32",
        border: "none",
        cursor: "pointer"
      }}>
        Start Campaign
      </button>
    </div>
  );
}

export default Hero;