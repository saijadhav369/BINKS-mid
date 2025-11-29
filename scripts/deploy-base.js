const hre = require("hardhat");
require("dotenv").config();

async function main() {
  console.log("🚀 Deploying BINKS contracts to Base Sepolia...\n");

  // Verify environment variables
  if (!process.env.PRIVATE_KEY) {
    throw new Error("❌ PRIVATE_KEY is not set in .env file");
  }

  // Get deployer account
  const [deployer] = await ethers.getSigners();
  console.log("📍 Deploying with account:", deployer.address);

  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("   Account balance:", ethers.formatEther(balance), "ETH");

  if (balance === 0n) {
    throw new Error(
      "❌ Account has no ETH balance. Please fund it with Base Sepolia testnet ETH."
    );
  }

  // Step 1: Deploy BINKSToken
  console.log("\n1️⃣ Deploying BINKSToken to Base Sepolia...");
  const BINKSToken = await ethers.getContractFactory("BINKSToken");
  const binksToken = await BINKSToken.deploy();
  await binksToken.waitForDeployment();
  const binksAddress = await binksToken.getAddress();
  console.log("   ✅ BINKSToken deployed to:", binksAddress);
  console.log("   📍 Explorer: https://sepolia.basescan.org/address/" + binksAddress);

  // Step 2: Deploy RewardContract
  console.log("\n2️⃣ Deploying RewardContract to Base Sepolia...");
  const RewardContract = await ethers.getContractFactory("RewardContract");
  const rewardContract = await RewardContract.deploy(binksAddress);
  await rewardContract.waitForDeployment();
  const rewardAddress = await rewardContract.getAddress();
  console.log("   ✅ RewardContract deployed to:", rewardAddress);
  console.log(
    "   📍 Explorer: https://sepolia.basescan.org/address/" + rewardAddress
  );

  // Step 3: Set RewardContract as minter
  console.log("\n3️⃣ Authorizing RewardContract as minter...");
  const tx = await binksToken.setRewardContract(rewardAddress);
  await tx.wait();
  console.log("   ✅ RewardContract authorized");

  // Step 4: Display summary
  console.log("\n" + "=".repeat(60));
  console.log("🎉 BASE SEPOLIA DEPLOYMENT COMPLETE");
  console.log("=".repeat(60));
  console.log("Network:          Base Sepolia (chainId: 84532)");
  console.log("BINKSToken:       ", binksAddress);
  console.log("RewardContract:   ", rewardAddress);
  console.log("=".repeat(60));
  console.log("\n📋 Next steps:");
  console.log("1. Update frontend .env with these addresses");
  console.log("2. Set VITE_CHAIN_ID=84532");
  console.log("3. Update RPC URL to Base Sepolia");
  console.log("4. Test with RainbowKit wallet on Base Sepolia");
  console.log("\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment error:", error);
    process.exit(1);
  });
