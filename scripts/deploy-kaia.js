const hre = require("hardhat");
require("dotenv").config();

async function main() {
  console.log("🚀 Deploying BINKS contracts to Kaia Kairos Testnet...\n");

  // Verify environment variables
  if (!process.env.KAIA_PRIVATE_KEY) {
    throw new Error(
      "❌ KAIA_PRIVATE_KEY is not set in .env file\n   Please add your Kaia wallet private key"
    );
  }

  // Get deployer account
  const [deployer] = await ethers.getSigners();
  console.log("📍 Deploying with account:", deployer.address);

  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("   Account balance:", ethers.formatEther(balance), "KAIA");

  if (balance === 0n) {
    throw new Error(
      "❌ Account has no KAIA balance. Please fund it with Kaia Kairos testnet KAIA.\n" +
      "   Get testnet KAIA from: https://kairos.kaiascan.io"
    );
  }

  // Step 1: Deploy BINKSToken
  console.log("\n1️⃣ Deploying BINKSToken to Kaia Kairos...");
  const BINKSToken = await ethers.getContractFactory("BINKSToken");
  const binksToken = await BINKSToken.deploy();
  await binksToken.waitForDeployment();
  const binksAddress = await binksToken.getAddress();
  console.log("   ✅ BINKSToken deployed to:", binksAddress);
  console.log(
    "   📍 Explorer: https://kairos.kaiascope.com/account/" + binksAddress
  );

  // Step 2: Deploy RewardContract
  console.log("\n2️⃣ Deploying RewardContract to Kaia Kairos...");
  const RewardContract = await ethers.getContractFactory("RewardContract");
  const rewardContract = await RewardContract.deploy(binksAddress);
  await rewardContract.waitForDeployment();
  const rewardAddress = await rewardContract.getAddress();
  console.log("   ✅ RewardContract deployed to:", rewardAddress);
  console.log(
    "   📍 Explorer: https://kairos.kaiascope.com/account/" + rewardAddress
  );

  // Step 3: Set RewardContract as minter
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
  console.log("\n" + "=".repeat(70));
  console.log("🎉 KAIA KAIROS DEPLOYMENT COMPLETE");
  console.log("=".repeat(70));
  console.log("Network:          Kaia Kairos Testnet (ChainID: 1001)");
  console.log("BINKSToken:       ", binksAddress);
  console.log("RewardContract:   ", rewardAddress);
  console.log("=".repeat(70));
  console.log("\n📋 Next steps:");
  console.log("1. Copy these addresses to frontend/.env:");
  console.log(`   VITE_BINKS_TOKEN_ADDRESS=${binksAddress}`);
  console.log(`   VITE_REWARD_CONTRACT_ADDRESS=${rewardAddress}`);
  console.log("2. Set VITE_CHAIN_ID=1001");
  console.log("3. Set VITE_RPC_URL=https://public-en-kairos.node.kaia.io");
  console.log("4. Set VITE_NETWORK=kaiaKairos");
  console.log("5. Start frontend with: npm run frontend");
  console.log("6. Connect with Kaia wallet");
  console.log("\n📊 Explorer Links:");
  console.log(`   Kaiascope: https://kairos.kaiascope.com`);
  console.log(`   Kaiascan: https://kairos.kaiascan.io`);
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
    console.error("❌ Deployment error:", error.message);
    process.exit(1);
  });
