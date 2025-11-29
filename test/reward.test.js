const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("BINKS Waste-to-Token Rewards System", function () {
  let binksToken, rewardContract;
  let owner, user1, user2;

  // Material enum values
  const Material = {
    ORGANIC: 0,
    PAPER: 1,
    GLASS: 2,
    METAL: 3,
    PLASTIC: 4,
  };

  // Impact scores for verification
  const impactScores = {
    ORGANIC: 1,  // 10 BINKS per KG
    PAPER: 2,    // 20 BINKS per KG
    GLASS: 3,    // 30 BINKS per KG
    METAL: 4,    // 40 BINKS per KG
    PLASTIC: 5,  // 50 BINKS per KG
  };

  before(async function () {
    // Get test accounts
    [owner, user1, user2] = await ethers.getSigners();

    // Deploy BINKSToken
    const BINKSToken = await ethers.getContractFactory("BINKSToken");
    binksToken = await BINKSToken.deploy();
    await binksToken.waitForDeployment();

    // Deploy RewardContract
    const RewardContract = await ethers.getContractFactory("RewardContract");
    const binksAddress = await binksToken.getAddress();
    rewardContract = await RewardContract.deploy(binksAddress);
    await rewardContract.waitForDeployment();

    // Authorize RewardContract to mint
    await binksToken.setRewardContract(await rewardContract.getAddress());
  });

  describe("Deployment", function () {
    it("Should deploy BINKSToken correctly", async function () {
      expect(await binksToken.name()).to.equal("BINKS Token");
      expect(await binksToken.symbol()).to.equal("BINKS");
      expect(await binksToken.decimals()).to.equal(18);
    });

    it("Should deploy RewardContract correctly", async function () {
      expect(await rewardContract.BASE_RATE()).to.equal(10);
      expect(await rewardContract.getTotalRewardsDistributed()).to.equal(0);
    });

    it("Should set RewardContract as authorized minter", async function () {
      const authorized = await binksToken.rewardContract();
      expect(authorized).to.equal(await rewardContract.getAddress());
    });
  });

  describe("Impact Scores", function () {
    it("Should have correct impact scores", async function () {
      expect(await rewardContract.getImpactScore(Material.ORGANIC)).to.equal(1);
      expect(await rewardContract.getImpactScore(Material.PAPER)).to.equal(2);
      expect(await rewardContract.getImpactScore(Material.GLASS)).to.equal(3);
      expect(await rewardContract.getImpactScore(Material.METAL)).to.equal(4);
      expect(await rewardContract.getImpactScore(Material.PLASTIC)).to.equal(5);
    });
  });

  describe("Reward Calculations", function () {
    // Test formula: reward = baseRate * weightInGrams * impactScore * 10^15
    // 10^15 because: 10^18 (token decimals) / 1000 (grams to kg) = 10^15

    it("Should calculate reward correctly for 500g Plastic", async function () {
      // Formula: 10 * 500 * 5 * 10^15 = 25 * 10^18 = 25 BINKS
      const weight = 500; // grams
      const material = Material.PLASTIC;
      const expectedReward = BigInt(10) * BigInt(weight) * BigInt(5) * BigInt(10) ** BigInt(15);
      const calculatedReward = await rewardContract.calculateReward(
        material,
        weight
      );
      expect(calculatedReward).to.equal(expectedReward);
      console.log(`   Plastic 500g → ${ethers.formatEther(calculatedReward)} BINKS`);
    });

    it("Should calculate reward correctly for 1000g Metal", async function () {
      // Formula: 10 * 1000 * 4 * 10^15 = 40 * 10^18 = 40 BINKS
      const weight = 1000; // grams (1 KG)
      const material = Material.METAL;
      const expectedReward = BigInt(10) * BigInt(weight) * BigInt(4) * BigInt(10) ** BigInt(15);
      const calculatedReward = await rewardContract.calculateReward(
        material,
        weight
      );
      expect(calculatedReward).to.equal(expectedReward);
      console.log(`   Metal 1000g → ${ethers.formatEther(calculatedReward)} BINKS`);
    });

    it("Should calculate reward correctly for 250g Glass", async function () {
      // Formula: 10 * 250 * 3 * 10^15 = 7.5 * 10^18 = 7.5 BINKS
      const weight = 250; // grams
      const material = Material.GLASS;
      const expectedReward = BigInt(10) * BigInt(weight) * BigInt(3) * BigInt(10) ** BigInt(15);
      const calculatedReward = await rewardContract.calculateReward(
        material,
        weight
      );
      expect(calculatedReward).to.equal(expectedReward);
      console.log(`   Glass 250g → ${ethers.formatEther(calculatedReward)} BINKS`);
    });
  });

  describe("Waste Disposal & Rewards", function () {
    it("Should reward user for disposing Plastic", async function () {
      const weight = 500; // grams
      const material = Material.PLASTIC;

      // Calculate expected reward
      const expectedReward =
        BigInt(10) * BigInt(weight) * BigInt(5) * BigInt(10) ** BigInt(15);

      // Check balance before
      const balanceBefore = await binksToken.balanceOf(user1.address);
      console.log(
        `   Balance before: ${ethers.formatEther(balanceBefore)} BINKS`
      );

      // Execute reward
      await rewardContract.rewardUser(user1.address, material, weight);

      // Check balance after
      const balanceAfter = await binksToken.balanceOf(user1.address);
      console.log(`   Balance after:  ${ethers.formatEther(balanceAfter)} BINKS`);

      // Verify reward was added
      expect(balanceAfter).to.equal(balanceBefore + expectedReward);
      console.log(
        `   Reward received: ${ethers.formatEther(expectedReward)} BINKS`
      );
    });

    it("Should reward user for disposing Metal", async function () {
      const weight = 1000; // grams (1 KG)
      const material = Material.METAL;

      const expectedReward =
        BigInt(10) * BigInt(weight) * BigInt(4) * BigInt(10) ** BigInt(15);

      const balanceBefore = await binksToken.balanceOf(user2.address);
      console.log(
        `   Balance before: ${ethers.formatEther(balanceBefore)} BINKS`
      );

      await rewardContract.rewardUser(user2.address, material, weight);

      const balanceAfter = await binksToken.balanceOf(user2.address);
      console.log(`   Balance after:  ${ethers.formatEther(balanceAfter)} BINKS`);

      expect(balanceAfter).to.equal(balanceBefore + expectedReward);
      console.log(
        `   Reward received: ${ethers.formatEther(expectedReward)} BINKS`
      );
    });

    it("Should handle multiple disposal events", async function () {
      const address = user1.address;
      let expectedBalance = await binksToken.balanceOf(address);

      // Dispose Organic (500g)
      const organic =
        BigInt(10) * BigInt(500) * BigInt(1) * BigInt(10) ** BigInt(15);
      await rewardContract.rewardUser(address, Material.ORGANIC, 500);
      expectedBalance += organic;
      expect(await binksToken.balanceOf(address)).to.equal(expectedBalance);

      // Dispose Paper (750g)
      const paper =
        BigInt(10) * BigInt(750) * BigInt(2) * BigInt(10) ** BigInt(15);
      await rewardContract.rewardUser(address, Material.PAPER, 750);
      expectedBalance += paper;
      expect(await binksToken.balanceOf(address)).to.equal(expectedBalance);

      console.log(
        `   Final balance: ${ethers.formatEther(expectedBalance)} BINKS`
      );
    });

    it("Should track total rewards distributed", async function () {
      const totalBefore = await rewardContract.getTotalRewardsDistributed();
      console.log(`   Total rewards before: ${ethers.formatEther(totalBefore)} BINKS`);

      const reward =
        BigInt(10) * BigInt(600) * BigInt(3) * BigInt(10) ** BigInt(15);
      await rewardContract.rewardUser(user2.address, Material.GLASS, 600);

      const totalAfter = await rewardContract.getTotalRewardsDistributed();
      console.log(`   Total rewards after:  ${ethers.formatEther(totalAfter)} BINKS`);

      expect(totalAfter).to.equal(totalBefore + reward);
    });
  });

  describe("Edge Cases & Validation", function () {
    it("Should reject zero weight", async function () {
      await expect(
        rewardContract.rewardUser(user1.address, Material.PLASTIC, 0)
      ).to.be.revertedWith("Weight must be greater than 0");
    });

    it("Should reject zero address", async function () {
      await expect(
        rewardContract.rewardUser(
          ethers.ZeroAddress,
          Material.PLASTIC,
          500
        )
      ).to.be.revertedWith("Invalid user address");
    });

    it("Should reject non-RewardContract mints", async function () {
      await expect(binksToken.mint(user1.address, ethers.parseEther("10")))
        .to.be.revertedWith("Only RewardContract can mint");
    });
  });

  describe("Token Properties", function () {
    it("Should have correct total supply after rewards", async function () {
      const supply = await binksToken.totalSupply();
      const distributed = await rewardContract.getTotalRewardsDistributed();
      expect(supply).to.equal(distributed);
      console.log(`   Total supply: ${ethers.formatEther(supply)} BINKS`);
    });

    it("Should return SVG logo data URI", async function () {
      const logoUri = await binksToken.getLogoDataURI();
      expect(logoUri).to.include("data:image/svg+xml");
      expect(logoUri).to.include("#39FF14"); // Neon green
      console.log(`   Logo URI format: ${logoUri.substring(0, 50)}...`);
    });
  });
});
