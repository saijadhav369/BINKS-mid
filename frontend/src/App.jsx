import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WagmiProvider } from "wagmi";
import { RainbowKitProvider } from "@rainbow-me/rainbowkit";
import "@rainbow-me/rainbowkit/styles.css";
import { config } from "./config/wagmi";

// Create QueryClient for wagmi v2
const queryClient = new QueryClient();
import WalletConnect from "./components/WalletConnect";
import MaterialSelector from "./components/MaterialSelector";
import DisposeButton from "./components/DisposeButton";
import BalanceCard from "./components/BalanceCard";
import "./App.css";

function AppContent() {
  const [selectedMaterial, setSelectedMaterial] = useState(0);
  const [weight, setWeight] = useState(500);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleMaterialSelect = (material) => {
    setSelectedMaterial(material);
  };

  const handleWeightChange = (w) => {
    setWeight(w);
  };

  const handleDisposeSuccess = () => {
    // Trigger balance refresh
    setRefreshTrigger((prev) => prev + 1);
    // Reset weight after successful disposal
    setTimeout(() => {
      setWeight(500);
    }, 2000);
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="header">
        <div className="logo-section">
          <div className="logo-svg">
            <svg
              viewBox="0 0 200 200"
              xmlns="http://www.w3.org/2000/svg"
              style={{ width: "100%", height: "100%" }}
            >
              <rect fill="#000000" width="200" height="200" />
              <circle fill="#39FF14" cx="100" cy="100" r="60" />
              <text
                x="100"
                y="115"
                fontSize="48"
                fontWeight="bold"
                fill="#000000"
                textAnchor="middle"
                fontFamily="Arial"
              >
                B
              </text>
            </svg>
          </div>
          <div>
            <div className="logo-text">BINKS</div>
            <div className="tagline">WASTE TO TOKEN REWARDS</div>
          </div>
        </div>
        <div className="header-right">
          <WalletConnect />
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <h1 style={{ color: "#39ff14", textAlign: "center", marginBottom: "10px" }}>
          ♻️ Earn Tokens by Disposing Waste
        </h1>
        <p
          style={{
            color: "#999",
            textAlign: "center",
            marginBottom: "40px",
            fontSize: "12px",
          }}
        >
          Select your waste material, enter the weight, and submit to earn BINKS tokens
        </p>

        {/* Cards Grid */}
        <div className="cards-grid">
          <BalanceCard refreshTrigger={refreshTrigger} />
          <MaterialSelector
            onMaterialSelect={handleMaterialSelect}
            onWeightChange={handleWeightChange}
          />
        </div>

        {/* Dispose Button */}
        <div style={{ maxWidth: "900px", width: "100%", marginBottom: "40px" }}>
          <DisposeButton
            selectedMaterial={selectedMaterial}
            weight={weight}
            onSuccess={handleDisposeSuccess}
          />
        </div>

        {/* Info Section */}
        <div
          style={{
            maxWidth: "900px",
            width: "100%",
            background: "rgba(57, 255, 20, 0.05)",
            border: "1px solid #39ff14",
            borderRadius: "8px",
            padding: "25px",
            fontSize: "12px",
            lineHeight: "1.8",
          }}
        >
          <h3 style={{ color: "#39ff14", marginBottom: "15px" }}>📊 Reward Formula</h3>
          <p>
            <strong>Reward = Base Rate × Weight (kg) × Impact Score</strong>
          </p>
          <br />
          <p style={{ marginBottom: "15px" }}>
            <strong>Base Rate:</strong> 10 BINKS tokens per kilogram
          </p>
          <div style={{ marginLeft: "20px", color: "#ccc" }}>
            <p>🔹 Organic: 1× = 10 BINKS/kg</p>
            <p>🔹 Paper: 2× = 20 BINKS/kg</p>
            <p>🔹 Glass: 3× = 30 BINKS/kg</p>
            <p>🔹 Metal: 4× = 40 BINKS/kg</p>
            <p>🔹 Plastic: 5× = 50 BINKS/kg</p>
          </div>
          <br />
          <p style={{ fontSize: "11px", color: "#999", marginTop: "15px" }}>
            💡 Example: Disposing 500g of Plastic (impact 5) = 10 × 0.5 × 5 = 25 BINKS
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer
        style={{
          borderTop: "2px solid #39ff14",
          padding: "20px",
          textAlign: "center",
          color: "#999",
          fontSize: "11px",
        }}
      >
        <p>🌍 BINKS - Waste to Token Rewards System | Hackathon 2024</p>
        <p style={{ marginTop: "10px", fontSize: "10px" }}>
          Built with Solidity, Hardhat, and React
        </p>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WagmiProvider config={config}>
        <RainbowKitProvider>
          <AppContent />
        </RainbowKitProvider>
      </WagmiProvider>
    </QueryClientProvider>
  );
}
