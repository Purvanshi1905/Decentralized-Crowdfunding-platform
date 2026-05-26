const { ethers } = require("hardhat");

async function main() {
  console.log("Deploying contract...");

  const Campaign = await ethers.getContractFactory("FundChain");
  const campaign = await Campaign.deploy();

  await campaign.deployed();

  console.log("✅ Contract deployed to:", campaign.address);
}

main().catch((error) => {
  console.error("❌ Error:", error);
  process.exit(1);
});