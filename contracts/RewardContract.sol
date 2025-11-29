// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import "./BINKSToken.sol";

/**
 * @title RewardContract
 * @dev Handles waste material disposal and token rewards
 * Rewards formula: reward = baseRate * weightInKg * impactScore
 * Base rate: 10 BINKS tokens per KG
 */
contract RewardContract {
    // Material enum for waste types
    enum Material {
        ORGANIC,  // Impact score: 1
        PAPER,    // Impact score: 2
        GLASS,    // Impact score: 3
        METAL,    // Impact score: 4
        PLASTIC   // Impact score: 5
    }

    // Reference to the BINKS token contract
    BINKSToken public binksToken;

    // Base reward rate: 10 tokens per KG
    uint256 public constant BASE_RATE = 10;

    // Impact scores for each material (maps to impact multiplier)
    mapping(Material => uint256) public impactScores;

    // Track total rewards distributed
    uint256 public totalRewardsDistributed;

    // Event for tracking disposals
    event WasteDisposed(
        address indexed user,
        Material material,
        uint256 weightInGrams,
        uint256 weightInKg,
        uint256 impactScore,
        uint256 rewardAmount
    );

    /**
     * @dev Initialize the contract with token address
     */
    constructor(address _binksTokenAddress) {
        require(_binksTokenAddress != address(0), "Invalid token address");
        binksToken = BINKSToken(_binksTokenAddress);

        // Set impact scores for each material
        impactScores[Material.ORGANIC] = 1;
        impactScores[Material.PAPER] = 2;
        impactScores[Material.GLASS] = 3;
        impactScores[Material.METAL] = 4;
        impactScores[Material.PLASTIC] = 5;
    }

    /**
     * @dev Reward a user for disposing waste
     * @param user Address of the user disposing waste
     * @param material Type of waste material
     * @param weightInGrams Weight of waste in grams
     */
    function rewardUser(
        address user,
        Material material,
        uint256 weightInGrams
    ) external {
        require(user != address(0), "Invalid user address");
        require(weightInGrams > 0, "Weight must be greater than 0");

        // Get impact score for the material
        uint256 impact = impactScores[material];

        // Convert grams to kilograms (1 KG = 1000 grams)
        uint256 weightInKg = weightInGrams / 1000;

        // If weight is less than 1kg, we still want to reward fractionally
        // So we use the full grams converted to decimals (18 decimals for token)
        // reward = baseRate * (weightInGrams / 1000) * impactScore
        // In wei: reward = baseRate * weightInGrams * 10^18 / 1000 * impactScore
        uint256 rewardAmount = (BASE_RATE * weightInGrams * impact * 10 ** 15); // 10^18 / 1000 = 10^15

        // Mint tokens to the user
        binksToken.mint(user, rewardAmount);

        // Track total rewards
        totalRewardsDistributed += rewardAmount;

        // Emit event
        emit WasteDisposed(
            user,
            material,
            weightInGrams,
            weightInKg,
            impact,
            rewardAmount
        );
    }

    /**
     * @dev Get the impact score for a material
     */
    function getImpactScore(Material material) external view returns (uint256) {
        return impactScores[material];
    }

    /**
     * @dev Calculate reward amount for given parameters (for frontend estimation)
     */
    function calculateReward(Material material, uint256 weightInGrams)
        external
        view
        returns (uint256)
    {
        require(weightInGrams > 0, "Weight must be greater than 0");
        uint256 impact = impactScores[material];
        return (BASE_RATE * weightInGrams * impact * 10 ** 15);
    }

    /**
     * @dev Get total rewards distributed
     */
    function getTotalRewardsDistributed() external view returns (uint256) {
        return totalRewardsDistributed;
    }
}
