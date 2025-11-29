import React, { useState, useEffect } from "react";
import { useAccount, usePublicClient } from "wagmi";
import { BINKS_TOKEN_ADDRESS, BINKS_TOKEN_ABI } from "../config/wagmi";
import "../styles/BalanceCard.css";

export default function BalanceCard({ refreshTrigger }) {
  const { address, isConnected } = useAccount();
  const publicClient = usePublicClient();
  const [balance, setBalance] = useState("0");
  const [isLoading, setIsLoading] = useState(false);
  const [logoUri, setLogoUri] = useState(null);

  // Fetch balance and logo
  useEffect(() => {
    const fetchData = async () => {
      if (!isConnected || !address || !publicClient) {
        setBalance("0");
        return;
      }

      setIsLoading(true);
      try {
        // Fetch balance
        const balanceData = await publicClient.readContract({
          address: BINKS_TOKEN_ADDRESS,
          abi: BINKS_TOKEN_ABI,
          functionName: "balanceOf",
          args: [address],
        });

        // Convert from wei to BINKS (divide by 10^18)
        const balanceInBinks = Number(balanceData) / 1e18;
        setBalance(balanceInBinks.toFixed(2));

        // Fetch logo on first load
        if (!logoUri) {
          try {
            const logo = await publicClient.readContract({
              address: BINKS_TOKEN_ADDRESS,
              abi: BINKS_TOKEN_ABI,
              functionName: "getLogoDataURI",
            });
            setLogoUri(logo);
          } catch (err) {
            console.log("Could not fetch logo:", err);
          }
        }
      } catch (error) {
        console.error("Error fetching balance:", error);
        setBalance("0");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();

    // Set up polling for balance updates
    const interval = setInterval(fetchData, 3000); // Refresh every 3 seconds

    return () => clearInterval(interval);
  }, [address, isConnected, publicClient, refreshTrigger, logoUri]);

  return (
    <div className="balance-card card">
      <h2 className="card-title">💰 Your BINKS Balance</h2>

      <div className="logo-display">
        {logoUri ? (
          <img src={logoUri} alt="BINKS Logo" className="logo-image" />
        ) : (
          <div className="logo-placeholder">🪙</div>
        )}
      </div>

      <div className="balance-display">
        <div className="balance-label">Total Balance</div>
        <div className="balance-large">{isLoading ? "..." : balance}</div>
        <div className="balance-unit">BINKS</div>
      </div>

      {isConnected ? (
        <div className="wallet-info">
          <div style={{ marginBottom: "10px" }}>
            <strong>Connected Wallet</strong>
          </div>
          <div className="wallet-address">
            {address.substring(0, 6)}...{address.substring(-4)}
          </div>
          <div className="refresh-note">
            {isLoading ? "Updating balance..." : "Updates every 3 seconds"}
          </div>
        </div>
      ) : (
        <div className="wallet-info" style={{ textAlign: "center", color: "#999" }}>
          Connect your wallet to view balance
        </div>
      )}
    </div>
  );
}
