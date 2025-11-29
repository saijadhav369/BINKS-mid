const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying BINKS contracts to localhost...\n");

  // Get deployer account
  const [deployer] = await ethers.getSigners();
  console.log("📍 Deploying with account:", deployer.address);
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("   Account balance:", ethers.formatEther(balance), "ETH");

  // Step 1: Deploy BINKSToken
  console.log("\n1️⃣ Deploying BINKSToken...");
  const BINKSToken = await ethers.getContractFactory("BINKSToken");
  const binksToken = await BINKSToken.deploy();
  await binksToken.waitForDeployment();
  const binksAddress = await binksToken.getAddress();
  console.log("   ✅ BINKSToken deployed to:", binksAddress);

  // Step 2: Deploy RewardContract
  console.log("\n2️⃣ Deploying RewardContract...");
  const RewardContract = await ethers.getContractFactory("RewardContract");
  const rewardContract = await RewardContract.deploy(binksAddress);
  await rewardContract.waitForDeployment();
  const rewardAddress = await rewardContract.getAddress();
  console.log("   ✅ RewardContract deployed to:", rewardAddress);

  // Step 3: Set RewardContract as minter in BINKSToken
  console.log("\n3️⃣ Authorizing RewardContract as minter...");
  const tx = await binksToken.setRewardContract(rewardAddress);
  await tx.wait();
  console.log("   ✅ RewardContract authorized");

  // Step 4: Verify deployment
  console.log("\n4️⃣ Verifying deployment...");
  const authorized = await binksToken.rewardContract();
  console.log("   ✅ Authorized minter:", authorized);
  console.log("   ✅ Matches RewardContract:", authorized === rewardAddress);

  // Step 5: Display summary
  console.log("\n" + "=".repeat(60));
  console.log("🎉 DEPLOYMENT SUMMARY");
  console.log("=".repeat(60));
  console.log("Network:          localhost (Hardhat)");
  console.log("BINKSToken:       ", binksAddress);
  console.log("RewardContract:   ", rewardAddress);
  console.log("=".repeat(60));
  console.log("\n📋 Next steps:");
  console.log("1. Copy these addresses to your frontend .env file");
  console.log("2. Start frontend with: npm run frontend");
  console.log("3. Connect wallet and test waste disposal rewards");
  console.log("\n");

  // Return addresses for use in tests or other scripts
  return {
    binksToken: binksAddress,
    rewardContract: rewardAddress,
  };
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
