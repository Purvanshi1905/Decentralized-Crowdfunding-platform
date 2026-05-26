import React, { useEffect, useState } from "react";
import { getContract } from "../contract.js";
import { ethers } from "ethers";
import CampaignCard from "./CampaignCard"; 

function CampaignList() {
  const [campaigns, setCampaigns] = useState([]);

  useEffect(() => {
    loadCampaigns();
  }, []);

  const loadCampaigns = async () => {
    try {
      const contract = await getContract();
      const data = await contract.getCampaigns();

      const formatted = data.map((c) => ({
        id: Number(c.id),
        owner: c.owner,
        title: c.title,
        description: c.description,
        target: ethers.utils.formatEther(c.target), 
        amountRaised: ethers.utils.formatEther(c.amountRaised),
        deadline: new Date(Number(c.deadline) * 1000).toLocaleDateString(),
        completed: c.completed,
      }));

      setCampaigns(formatted);
    } catch (error) {
      console.error("Fetch Error:", error);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Created Campaigns</h2>
      <div style={styles.listGrid}>
        {campaigns.length === 0 ? (
          <p style={{ color: "#64748b" }}>No campaigns found on this network.</p>
        ) : (
          campaigns.map((c) => (
            <CampaignCard key={c.id} campaign={c} reload={loadCampaigns} />
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { width: "100%", maxWidth: "1200px" },
  heading: { fontSize: "2.5rem", marginBottom: "40px", textAlign: "center" },
  listGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "30px",
    justifyItems: "center"
  },
};

export default CampaignList;