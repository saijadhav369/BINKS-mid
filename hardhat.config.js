require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

// Helper function to validate private key
const getAccounts = (privateKey) => {
  if (!privateKey || privateKey === "your_private_key_here" || privateKey === "your_kaia_private_key_here") {
    return [];
  }
  return [privateKey];
};

/** @type import('hardhat/config').HardhatUserConfig */
const config = {
  solidity: "0.8.27",
  networks: {
    localhost: {
      url: "http://127.0.0.1:8545",
      chainId: 31337,
    },
    hardhat: {
      chainId: 31337,
    },
    baseSepolia: {
      url: process.env.BASE_SEPOLIA_RPC_URL || "https://sepolia.base.org",
      accounts: getAccounts(process.env.PRIVATE_KEY),
      chainId: 84532,
    },
    kaiaKairos: {
      url: process.env.KAIA_KAIROS_RPC_URL || "https://public-en-kairos.node.kaia.io",
      accounts: getAccounts(process.env.KAIA_PRIVATE_KEY),
      chainId: 1001,
    },
  },
  etherscan: {
    apiKey: {
      baseSepolia: process.env.BASESCAN_API_KEY || "",
      kaiaKairos: process.env.KAIASCAN_API_KEY || "",
    },
  },
};

module.exports = config;
