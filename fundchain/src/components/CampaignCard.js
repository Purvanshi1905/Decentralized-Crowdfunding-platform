import React, { useState } from "react";
import { getContract } from "../contract";
import { ethers } from "ethers";

function CampaignCard({ campaign, reload }) {
  const [amount, setAmount] = useState("");

  const donate = async () => {
    if (!amount || isNaN(amount)) return alert("Please enter a valid amount");
    try {
      const contract = await getContract();
      const tx = await contract.donateToCampaign(campaign.id, {
        value: ethers.utils.parseEther(amount),
      });
      await tx.wait();
      alert("🎉 Donation successful!");
      setAmount("");
      reload(); // Refreshes the list automatically
    } catch (error) {
      console.error(error);
      alert("Donation failed");
    }
  };

  const progress = (parseFloat(campaign.amountRaised) / parseFloat(campaign.target)) * 100;

  return (
    <div style={styles.card}>
      <h3 style={styles.title}>{campaign.title}</h3>
      <p style={styles.description}>{campaign.description}</p>
      
      <div style={styles.statsContainer}>
        <div>
          <span style={styles.label}>Target</span>
          <p style={styles.value}>{campaign.target} ETH</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span style={styles.label}>Raised</span>
          <p style={styles.value}>{campaign.amountRaised} ETH</p>
        </div>
      </div>

      <div style={styles.progressBarBg}>
        <div style={{ ...styles.progressFill, width: `${Math.min(progress, 100)}%` }}></div>
      </div>

      <div style={styles.donationRow}>
        <input
          type="number"
          placeholder="ETH"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={styles.input}
        />
        <button onClick={donate} style={styles.button}>Donate</button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: "#111827",
    border: "1px solid #1f2937",
    padding: "24px",
    borderRadius: "12px",
    width: "320px",
    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.5)"
  },
  title: { margin: "0 0 10px 0", fontSize: "1.25rem", color: "#10b981" },
  description: { color: "#9ca3af", fontSize: "0.9rem", marginBottom: "20px", minHeight: "45px" },
  statsContainer: { display: "flex", justifyContent: "space-between", marginBottom: "15px" },
  label: { fontSize: "0.75rem", color: "#6b7280", textTransform: "uppercase" },
  value: { margin: "4px 0 0 0", fontWeight: "bold" },
  progressBarBg: { height: "8px", backgroundColor: "#374151", borderRadius: "4px", overflow: "hidden", marginBottom: "20px" },
  progressFill: { height: "100%", backgroundColor: "#10b981", borderRadius: "4px", transition: "width 0.3s ease" },
  donationRow: { display: "flex", gap: "10px" },
  input: { flex: 1, padding: "10px", borderRadius: "6px", border: "1px solid #374151", backgroundColor: "#030712", color: "white" },
  button: { padding: "10px 15px", backgroundColor: "#10b981", color: "white", border: "none", borderRadius: "6px", fontWeight: "bold", cursor: "pointer" }
};

export default CampaignCard;