import React, { useState } from "react";
import { getContract } from "../contract.js";
import { ethers } from "ethers";

function CreateCampaign() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [target, setTarget] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !description || !target || !deadline) {
      alert("Please fill all fields");
      return;
    }

    const deadlineTimestamp = Math.floor(new Date(deadline).getTime() / 1000);
    const currentTime = Math.floor(Date.now() / 1000);

    if (deadlineTimestamp <= currentTime) {
      alert("Deadline must be in the future");
      return;
    }

    if (parseFloat(target) <= 0) {
      alert("Target must be greater than 0");
      return;
    }

    try {
      const contract = await getContract();
      console.log("Creating campaign...");

      const tx = await contract.createCampaign(
        title,
        description,
        ethers.utils.parseEther(target),
        deadlineTimestamp
      );

      await tx.wait();
      alert("✅ Campaign Created on Blockchain!");

      setTitle("");
      setDescription("");
      setTarget("");
      setDeadline("");
    } catch (error) {
      console.error("Error:", error);
      alert(error.reason || error.message || "Transaction failed");
    }
  };

  return (
    /* This outer div ensures the wide form stays centered on your black screen */
    <div style={styles.wrapper}>
      <div style={styles.container}>
        <h2 style={styles.title}>Create Campaign</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Campaign Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={styles.input}
          />

          <textarea
            placeholder="Campaign Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={styles.textarea}
          />

          <input
            type="number"
            placeholder="Target Amount (ETH)"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            style={styles.input}
          />

          <input
            type="datetime-local"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            Create Campaign
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    padding: "20px 0",
  },
  container: {
    padding: "40px",
    backgroundColor: "#111827", // Dark Navy
    color: "white",
    borderRadius: "15px",
    width: "100%",
    maxWidth: "1000px", // Increased width to match your previous screen
    boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
    border: "1px solid #1f2937",
  },
  title: {
    fontSize: "2rem",
    marginBottom: "25px",
    fontWeight: "bold",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  input: {
    padding: "15px",
    borderRadius: "8px",
    border: "1px solid #374151",
    fontSize: "1rem",
    outline: "none",
  },
  textarea: {
    padding: "15px",
    borderRadius: "8px",
    border: "1px solid #374151",
    minHeight: "120px",
    fontSize: "1rem",
    outline: "none",
    resize: "vertical",
  },
  button: {
    padding: "16px",
    backgroundColor: "#22c55e", // Bright Green
    border: "none",
    borderRadius: "10px",
    color: "white",
    fontWeight: "bold",
    fontSize: "1.1rem",
    cursor: "pointer",
    marginTop: "10px",
    transition: "background 0.3s ease",
  },
};

export default CreateCampaign;