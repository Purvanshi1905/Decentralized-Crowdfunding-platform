import { ethers } from "ethers";
import FundChain from "./FundChain.json";

const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

export const getContract = async () => {
  if (!window.ethereum) {
    alert("Install MetaMask");
    return;
  }

  // 🔥 STEP 1: Force switch to Hardhat network
  await window.ethereum.request({
    method: "wallet_switchEthereumChain",
    params: [{ chainId: "0x7A69" }], // 31337
  });

  // 🔥 STEP 2: Request account access
  await window.ethereum.request({
    method: "eth_requestAccounts",
  });

  // 🔥 STEP 3: Create provider (ethers v5)
  const provider = new ethers.providers.Web3Provider(window.ethereum);
  const signer = provider.getSigner();

  // 🔥 STEP 4: Connect contract
  const contract = new ethers.Contract(
    contractAddress,
    FundChain.abi,
    signer
  );

  return contract;
};