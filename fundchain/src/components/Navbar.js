import React, { useState, useEffect } from "react";

function Navbar({ account, setAccount }) {

  const connectWallet = async () => {
    console.log("Connect button clicked");

    if (typeof window.ethereum === "undefined") {
      alert("MetaMask not detected");
      return;
    }

    try {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      console.log("Accounts:", accounts);

      if (accounts.length > 0) {
        setAccount(accounts[0]);
      }
    } catch (error) {
      console.error("Error connecting:", error);
    }
  };

  useEffect(() => {
    const checkConnection = async () => {
      if (window.ethereum) {
        const accounts = await window.ethereum.request({
          method: "eth_accounts",
        });

        if (accounts.length > 0) {
          setAccount(accounts[0]);
        }
      }
    };

    checkConnection();
  }, [setAccount]);

  return (
    <div style={styles.navbar}>
      <h2 style={styles.logo}>FundChain</h2>

      <button
        style={styles.button}
        onClick={() => {
          console.log("Button pressed");
          connectWallet();
        }}
      >
        {account
  ? "🟢 " + account.slice(0, 6) + "..." + account.slice(-4)
  : "Connect Wallet"}
      </button>
    </div>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    backgroundColor: "#0f172a",
    color: "white",
  },
  logo: {
    margin: 0,
  },
  button: {
    padding: "10px 20px",
    backgroundColor: "#22c55e",
    border: "none",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default Navbar;