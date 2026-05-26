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
    console.error("Error:", error);
  }
};