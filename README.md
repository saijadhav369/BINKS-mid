# 🪙 BINKS - Waste to Token Rewards System

A complete hackathon-ready project implementing a **waste-to-token rewards system** using smart contracts and a React frontend. Users dispose of waste materials and earn BINKS tokens instantly on the blockchain.

## 🎯 Project Overview

**BINKS** is a decentralized application (dApp) that incentivizes waste disposal through cryptocurrency rewards. The system uses the following formula:

```
Reward = Base Rate × Weight (kg) × Impact Score
```

Where:
- **Base Rate**: 10 BINKS tokens per kilogram
- **Impact Score**: Material-specific multiplier (1-5)

### Material Rewards

| Material | Impact Score | Tokens per KG |
|----------|--------------|---------------|
| Organic  | 1            | 10 BINKS      |
| Paper    | 2            | 20 BINKS      |
| Glass    | 3            | 30 BINKS      |
| Metal    | 4            | 40 BINKS      |
| Plastic  | 5            | 50 BINKS      |

**Example**: Disposing 500g of Plastic = 10 × 0.5 × 5 = **25 BINKS**

---

## 🏗️ Project Structure

```
BINKS-mid/
├── contracts/                    # Solidity smart contracts
│   ├── BINKSToken.sol           # ERC-20 token contract
│   └── RewardContract.sol        # Waste disposal & rewards logic
├── scripts/
│   ├── deploy.js                # Deploy to localhost (Hardhat)
│   └── deploy-base.js           # Deploy to Base Sepolia testnet
├── test/
│   └── reward.test.js           # Comprehensive test suite
├── frontend/                     # Vite + React application
│   ├── src/
│   │   ├── components/          # React components
│   │   │   ├── BalanceCard.jsx
│   │   │   ├── DisposeButton.jsx
│   │   │   ├── MaterialSelector.jsx
│   │   │   └── WalletConnect.jsx
│   │   ├── config/
│   │   │   └── wagmi.js         # Web3 configuration (wagmi + viem)
│   │   ├── styles/              # Component-specific CSS
│   │   ├── App.jsx              # Main app component
│   │   ├── App.css              # App styling
│   │   ├── index.css            # Global styles
│   │   └── main.jsx             # Entry point
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── .env                     # Environment variables
├── hardhat.config.js            # Hardhat configuration
├── package.json                 # Root dependencies
├── .env.example                 # Environment template
└── README.md                    # This file
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** v16+ and **npm** v8+
- **MetaMask** or compatible Web3 wallet
- **Git** (for cloning)

### 1. Installation

```bash
# Clone the repository
git clone <repo-url>
cd BINKS-mid

# Install root dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### 2. Environment Setup

Copy the example environment file:

```bash
cp .env.example .env
```

The `.env` file is already configured for **localhost** (Hardhat). For **Base Sepolia**, update:

```env
PRIVATE_KEY=your_private_key_here
BASE_SEPOLIA_RPC_URL=https://sepolia.base.org
BASESCAN_API_KEY=your_basescan_api_key
```

### 3. Start Hardhat Local Node

```bash
npm run node
```

This starts a local Ethereum network on `http://127.0.0.1:8545` with test accounts.

**Keep this terminal running in the background.**

### 4. Deploy Contracts to Localhost

In a **new terminal**:

```bash
npm run deploy
```

Expected output:
```
🚀 Deploying BINKS contracts to localhost...

BINKSToken deployed to: 0x5FbDB2315678afccb333f8a9ced29b3d4dff01ac
RewardContract deployed to: 0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512
```

**Copy these addresses to `frontend/.env`:**

```env
VITE_BINKS_TOKEN_ADDRESS=0x5FbDB2315678afccb333f8a9ced29b3d4dff01ac
VITE_REWARD_CONTRACT_ADDRESS=0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512
```

### 5. Start the Frontend

```bash
npm run frontend
```

Opens at `http://localhost:5173` by default.

### 6. Test in Browser

1. **Connect Wallet**: Click "Connect Wallet" → Select Hardhat network → Choose an account
2. **Select Material**: Choose waste type from dropdown
3. **Enter Weight**: Default is 500g (adjust as needed)
4. **Dispose & Earn**: Click button to submit transaction
5. **View Balance**: See updated BINKS balance in real-time

---

## 🧪 Testing

Run the test suite to verify contract functionality:

```bash
npm test
```

### What Tests Cover

✅ Token deployment and initialization
✅ Impact score mapping
✅ Reward calculations (all materials)
✅ Waste disposal and token minting
✅ Multiple disposal events
✅ Total rewards tracking
✅ Edge cases and validation
✅ Token properties and SVG logo

### Example Test Output

```
BINKS Waste-to-Token Rewards System
  Deployment
    ✓ Should deploy BINKSToken correctly
    ✓ Should deploy RewardContract correctly
    ✓ Should set RewardContract as authorized minter
  Impact Scores
    ✓ Should have correct impact scores
  Reward Calculations
    ✓ Should calculate reward correctly for 500g Plastic (25 BINKS)
    ✓ Should calculate reward correctly for 1000g Metal (40 BINKS)
    ✓ Should calculate reward correctly for 250g Glass (7.5 BINKS)
  ...
```

---

## 🌐 Deploying to Base Sepolia

### Prerequisites

1. **Private Key**: Export from MetaMask
2. **Base Sepolia ETH**: Get testnet funds from [Base Faucet](https://www.base.org/docs/resources/faucets)
3. **Explorer API Key**: Get from [BaseScan](https://sepolia.basescan.org)

### Steps

1. **Update `.env`**:

```env
PRIVATE_KEY=your_private_key_here
BASE_SEPOLIA_RPC_URL=https://sepolia.base.org
BASESCAN_API_KEY=your_basescan_api_key_here
```

2. **Deploy**:

```bash
npm run deploy:base
```

3. **Copy contract addresses** to `frontend/.env`

4. **Update frontend network**:

```env
VITE_CHAIN_ID=84532
VITE_NETWORK=baseSepolia
VITE_RPC_URL=https://sepolia.base.org
VITE_BINKS_TOKEN_ADDRESS=0x...
VITE_REWARD_CONTRACT_ADDRESS=0x...
```

5. **Start frontend**:

```bash
npm run frontend
```

---

## 🌏 Deploying to Kaia Kairos Testnet

### Network Details

| Property | Value |
|----------|-------|
| Chain ID | 1001 |
| Currency | KAIA |
| RPC URL | https://public-en-kairos.node.kaia.io |
| Explorer | https://kairos.kaiascope.com |

### ✅ Live Deployment Example

The BINKS contracts are **successfully deployed on Kaia Kairos Testnet**:

| Contract | Address |
|----------|---------|
| **BINKSToken** | [0xc1621AAec7F7e6a838683D6E33Ca088eeeD72079](https://kairos.kaiascope.com/account/0xc1621AAec7F7e6a838683D6E33Ca088eeeD72079) |
| **RewardContract** | [0x6Fc264CfBdDAfE306B7a07828C247C742cc1A3fC](https://kairos.kaiascope.com/account/0x6Fc264CfBdDAfE306B7a07828C247C742cc1A3fC) |

**Test it now**: Contracts are live and fully operational on Kaia Kairos!

### Prerequisites

1. **Private Key**: Export from Kaia wallet (MetaMask compatible)
2. **Kaia Kairos KAIA**: Get testnet funds from [Kaia Faucet](https://kairos.kaiascan.io)
3. **RPC URL**: Use public-en-kairos.node.kaia.io

### Deployment Steps

1. **Update `.env`** with your Kaia private key:

```env
KAIA_PRIVATE_KEY=your_kaia_private_key_here
KAIA_KAIROS_RPC_URL=https://public-en-kairos.node.kaia.io
```

2. **Deploy to Kaia Kairos**:

```bash
npm run deploy:kaia
```

Expected output:
```
🚀 Deploying BINKS contracts to Kaia Kairos Testnet...

BINKSToken deployed to: 0xc1621AAec7F7e6a838683D6E33Ca088eeeD72079
RewardContract deployed to: 0x6Fc264CfBdDAfE306B7a07828C247C742cc1A3fC
✅ RewardContract authorized
```

3. **Copy contract addresses** to `frontend/.env`:

```env
VITE_BINKS_TOKEN_ADDRESS=0xc1621AAec7F7e6a838683D6E33Ca088eeeD72079
VITE_REWARD_CONTRACT_ADDRESS=0x6Fc264CfBdDAfE306B7a07828C247C742cc1A3fC
```

4. **Update frontend network configuration**:

```env
VITE_CHAIN_ID=1001
VITE_NETWORK=kaiaKairos
VITE_RPC_URL=https://public-en-kairos.node.kaia.io
```

5. **Start frontend**:

```bash
npm run frontend
```

The app opens at `http://localhost:5173` and auto-detects the Kaia network.

6. **Connect your Kaia wallet**:
   - Open MetaMask (or Kaia wallet)
   - Add Kaia Kairos network manually if needed:
     - **Network Name**: Kaia Kairos
     - **RPC URL**: https://public-en-kairos.node.kaia.io
     - **Chain ID**: 1001
     - **Currency**: KAIA
   - Select Kaia Kairos network
   - Click "Connect Wallet" in the app
   - Start earning BINKS!

### Verify on Explorer

View our deployed contracts and test transactions:
- **Kaiascope**: https://kairos.kaiascope.com
- **Kaiascan**: https://kairos.kaiascan.io

Search by contract address to view transactions and verify deployment.

---

## 🛠️ Smart Contract Details

### BINKSToken.sol

**ERC-20 Token Contract** - Implements the BINKS token standard.

**Key Features**:
- Symbol: `BINKS`
- Decimals: 18
- Mintable only by `RewardContract`
- Includes on-chain SVG logo (black + neon green)

**Key Functions**:
- `setRewardContract(address)` - Authorize the rewards contract
- `mint(address, uint256)` - Mint tokens (only RewardContract)
- `getLogoDataURI()` - Retrieve SVG logo data URI

### RewardContract.sol

**Core Rewards Logic** - Handles waste disposal and token minting.

**Key Features**:
- Material enum: `ORGANIC, PAPER, GLASS, METAL, PLASTIC`
- Impact score mapping (1-5)
- Reward formula: `baseRate × weightInKg × impactScore`
- Event tracking for all disposals

**Key Functions**:
- `rewardUser(address, Material, uint256)` - Process waste disposal
- `calculateReward(Material, uint256)` - Estimate rewards (frontend use)
- `getImpactScore(Material)` - Query material multiplier
- `getTotalRewardsDistributed()` - View total distributed rewards

---

## 🎨 Frontend Architecture

### Technology Stack

- **Vite**: Lightning-fast build tool
- **React**: UI framework
- **wagmi v2**: Web3 React hooks
- **viem**: Ethereum client library
- **RainbowKit**: Beautiful wallet connection UI

### Components

#### **App.jsx**
Main application wrapper with layout and state management.

#### **WalletConnect.jsx**
RainbowKit integration for wallet connection.

#### **MaterialSelector.jsx**
- Material type dropdown (5 options)
- Weight input (in grams)
- Real-time reward estimation
- Formula display

#### **DisposeButton.jsx**
- Execute disposal transaction
- Show loading state
- Display transaction hash
- Handle success/error states

#### **BalanceCard.jsx**
- Display user's BINKS balance
- Show connected wallet address
- Auto-refresh every 3 seconds
- Render on-chain logo

### Styling

- **Theme**: Black background (`#000000`) + Neon green accents (`#39FF14`)
- **Font**: Monospaced (`Courier New`) for crypto aesthetic
- **Responsive**: Mobile-friendly design
- **Animations**: Hover effects, loading spinner, pulse animations

---

## 🔧 Configuration Files

### hardhat.config.js

Hardhat configuration with three networks:

- **localhost**: http://127.0.0.1:8545 (chainId: 31337)
- **baseSepolia**: https://sepolia.base.org (chainId: 84532)
- **kaiaKairos**: https://public-en-kairos.node.kaia.io (chainId: 1001)

### vite.config.js

Vite development server on port 5173 with React plugin.

### wagmi.js

Web3 configuration:
- Chain setup (Hardhat, Base Sepolia, Kaia Kairos)
- Custom Kaia Kairos chain definition
- Contract ABIs
- Environment variable loading
- Material definitions
- Network auto-detection

---

## 📊 How It Works

```
User Flow:
1. Connect Wallet (RainbowKit)
   ↓
2. Select Waste Material
   ↓
3. Enter Weight in Grams
   ↓
4. Preview Estimated Reward
   ↓
5. Click "Dispose & Earn Tokens"
   ↓
6. Wallet Signs Transaction
   ↓
7. Smart Contract:
   - Converts grams to kilograms
   - Retrieves material's impact score
   - Calculates: 10 × weightInKg × impactScore
   - Mints tokens to user's address
   ↓
8. Transaction Confirmed
   ↓
9. Balance Updates Automatically
```

---

## 🔐 Security Notes

✅ **ERC-20 Standard**: Follows OpenZeppelin's battle-tested implementation
✅ **Access Control**: Only RewardContract can mint tokens
✅ **Input Validation**: Weight > 0, non-zero addresses
✅ **Event Logging**: All disposals emit events for verification
✅ **No Admin Keys**: Once deployed, contract is immutable

---

## 🐛 Troubleshooting

### "Cannot find module 'hardhat'"

```bash
npm install
```

### Hardhat Node won't start

```bash
# Kill existing processes on port 8545
# Windows: taskkill /PID <pid> /F
# Mac/Linux: kill -9 <pid>

npm run node
```

### MetaMask shows wrong network

1. Open MetaMask settings
2. Networks → Add Network
3. **Network Name**: Hardhat Local
4. **RPC URL**: http://127.0.0.1:8545
5. **Chain ID**: 31337
6. **Symbol**: ETH

### Frontend can't connect to contracts

Check `frontend/.env`:
- Ensure contract addresses are correct
- RPC URL matches running network
- Hardhat node is running

### Transaction rejected

- Ensure wallet is connected to correct network
- Account has enough gas (Hardhat gives unlimited)
- Weight input is > 0

---

## 📈 Gas Estimates (Mainnet)

Approximate costs on Layer 2 (Base Sepolia):

- **Token Transfer**: ~40,000 gas
- **Reward Call**: ~80,000 gas
- **First Interaction**: ~100,000 gas

Base Sepolia has low fees due to layer 2 optimization.

---

## 🎓 Code Walkthrough

### Reward Calculation Example

**Input**: 500g of Plastic

**Contract Logic** (RewardContract.sol):
```solidity
weightInGrams = 500
material = PLASTIC (impact = 5)
reward = 10 * 500 * 5 * 10^15
reward = 25000 * 10^15 wei
reward = 25 * 10^18 wei = 25 BINKS
```

**Frontend Display**:
```jsx
balanceInBinks = reward / 1e18 = 25 BINKS
```

---

## 🏆 Features Implemented

✅ Full Solidity smart contracts
✅ ERC-20 token with SVG logo
✅ Multi-chain deployment (Hardhat, Base Sepolia, Kaia Kairos)
✅ Comprehensive test suite
✅ React + Vite frontend
✅ Wallet connection (RainbowKit + wagmi v2)
✅ Real-time balance updates
✅ Transaction status display
✅ Responsive dark UI
✅ Material selector with preview
✅ Weight input validation
✅ On-chain reward calculation
✅ Event logging
✅ Mobile-friendly design
✅ Auto-detecting network configuration

---

## 🚀 Production Checklist

- [x] ✅ Comprehensive test suite (16/16 tests passing)
- [x] ✅ Deploy on Kaia Kairos testnet
- [ ] Test on Base Sepolia thoroughly
- [ ] Audit smart contracts (recommended)
- [ ] Update `projectId` in wagmi.js for production RainbowKit
- [ ] Deploy frontend to Vercel/Netlify
- [ ] Set up HTTPS for production
- [ ] Monitor contract events via The Graph or chain-specific indexers
- [x] ✅ Test Kaia Kairos deployment
- [ ] Create documentation for users
- [ ] Set up customer support
- [ ] Monitor gas costs and optimize if needed

---

## 📄 License

MIT License - Built for Hackathon 2024

---

## 🤝 Support

**Questions?**
- Check the `test/` folder for usage examples
- Review contract ABIs in `config/wagmi.js`
- Look at component implementations for patterns

**Found a bug?**
- Open an issue with reproduction steps
- Check existing issues first

---

## 🌟 Credits

Built with ❤️ for Hackathon 2024

- **Smart Contracts**: Solidity 0.8.27 + OpenZeppelin
- **Blockchain**: Hardhat + Base Sepolia + Kaia Kairos
- **Frontend**: React + Vite + wagmi v2 + viem + RainbowKit
- **Design**: Black + Neon Green Cyberpunk Theme
- **Multi-Chain**: Supports Hardhat (localhost), Base Sepolia, and Kaia Kairos

---

## 📞 Quick Commands Reference

```bash
# Development
npm run node              # Start Hardhat local node
npm run deploy            # Deploy to localhost (Hardhat)
npm run test              # Run comprehensive test suite (16 tests)
npm run frontend          # Start React dev server (port 5173)

# Production Deployment
npm run deploy:base       # Deploy to Base Sepolia testnet
npm run deploy:kaia       # Deploy to Kaia Kairos testnet ✅ LIVE

# Build
npm run frontend:build    # Build frontend for production
npm run build             # Build contracts

# Cleanup
rm -rf node_modules       # Remove all dependencies
cd frontend && npm install # Reinstall frontend deps
```

**Recent deployments:**
- Kaia Kairos: BINKSToken @ `0xc1621AAec7F7e6a838683D6E33Ca088eeeD72079`
- Kaia Kairos: RewardContract @ `0x6Fc264CfBdDAfE306B7a07828C247C742cc1A3fC`

---

**Happy hacking! 🚀 Earn BINKS by disposing waste! ♻️**
