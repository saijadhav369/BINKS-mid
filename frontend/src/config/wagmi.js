import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { hardhat, baseSepolia } from "viem/chains";
import { http } from "viem";

const networkName = import.meta.env.VITE_NETWORK || "localhost";
const chainId = parseInt(import.meta.env.VITE_CHAIN_ID || "31337");

// Kaia Kairos Testnet configuration
const kaiaKairos = {
  id: 1001,
  name: "Kaia Kairos",
  nativeCurrency: { name: "KAIA", symbol: "KAIA", decimals: 18 },
  rpcUrls: {
    default: {
      http: ["https://public-en-kairos.node.kaia.io"],
    },
  },
  blockExplorers: {
    default: {
      name: "Kaiascope",
      url: "https://kairos.kaiascope.com",
    },
    kaiascan: {
      name: "Kaiascan",
      url: "https://kairos.kaiascan.io",
    },
  },
};

// Configure the chain based on network
let configChain = hardhat;
if (networkName === "baseSepolia" || chainId === 84532) {
  configChain = baseSepolia;
} else if (networkName === "kaiaKairos" || chainId === 1001) {
  configChain = kaiaKairos;
}

export const config = getDefaultConfig({
  appName: "BINKS - Waste to Token Rewards",
  projectId: "BINKS_HACKATHON_PROJECT", // Use your actual WalletConnect project ID if needed
  chains: [hardhat, baseSepolia, kaiaKairos],
  ssr: false,
  transports: {
    [hardhat.id]: http(import.meta.env.VITE_RPC_URL || "http://127.0.0.1:8545"),
    [baseSepolia.id]: http(import.meta.env.VITE_RPC_URL || "https://sepolia.base.org"),
    [kaiaKairos.id]: http(import.meta.env.VITE_RPC_URL || "https://public-en-kairos.node.kaia.io"),
  },
});

export const BINKS_TOKEN_ADDRESS = import.meta.env.VITE_BINKS_TOKEN_ADDRESS;
export const REWARD_CONTRACT_ADDRESS =
  import.meta.env.VITE_REWARD_CONTRACT_ADDRESS;
export const RPC_URL = import.meta.env.VITE_RPC_URL;
export const CHAIN_ID = chainId;
export const NETWORK = networkName;

// Contract ABIs
export const BINKS_TOKEN_ABI = [
  {
    inputs: [],
    name: "name",
    outputs: [{ internalType: "string", name: "", type: "string" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "symbol",
    outputs: [{ internalType: "string", name: "", type: "string" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "address", name: "account", type: "address" }],
    name: "balanceOf",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "totalSupply",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "decimals",
    outputs: [{ internalType: "uint8", name: "", type: "uint8" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "getLogoDataURI",
    outputs: [{ internalType: "string", name: "", type: "string" }],
    stateMutability: "pure",
    type: "function",
  },
];

export const REWARD_CONTRACT_ABI = [
  {
    inputs: [
      { internalType: "address", name: "user", type: "address" },
      { internalType: "uint8", name: "material", type: "uint8" },
      { internalType: "uint256", name: "weightInGrams", type: "uint256" },
    ],
    name: "rewardUser",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      { internalType: "uint8", name: "material", type: "uint8" },
      { internalType: "uint256", name: "weightInGrams", type: "uint256" },
    ],
    name: "calculateReward",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "uint8", name: "material", type: "uint8" }],
    name: "getImpactScore",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "getTotalRewardsDistributed",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    indexed: true,
    internalType: "address",
    name: "user",
    type: "address",
    inputs: [
      { indexed: true, internalType: "address", name: "user", type: "address" },
      { indexed: false, internalType: "uint8", name: "material", type: "uint8" },
      {
        indexed: false,
        internalType: "uint256",
        name: "weightInGrams",
        type: "uint256",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "weightInKg",
        type: "uint256",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "impactScore",
        type: "uint256",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "rewardAmount",
        type: "uint256",
      },
    ],
    name: "WasteDisposed",
    type: "event",
  },
];

export const MATERIALS = [
  { value: 0, label: "Organic", impactScore: 1, tokensPerKg: 10 },
  { value: 1, label: "Paper", impactScore: 2, tokensPerKg: 20 },
  { value: 2, label: "Glass", impactScore: 3, tokensPerKg: 30 },
  { value: 3, label: "Metal", impactScore: 4, tokensPerKg: 40 },
  { value: 4, label: "Plastic", impactScore: 5, tokensPerKg: 50 },
];
