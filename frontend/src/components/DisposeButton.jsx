import React, { useState } from "react";
import { useAccount, usePublicClient, useWalletClient } from "wagmi";
import { REWARD_CONTRACT_ADDRESS, REWARD_CONTRACT_ABI } from "../config/wagmi";
import "../styles/DisposeButton.css";

export default function DisposeButton({
  selectedMaterial,
  weight,
  onSuccess,
  onError,
}) {
  const { address, isConnected } = useAccount();
  const publicClient = usePublicClient();
  const { data: walletClient } = useWalletClient();

  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [txHash, setTxHash] = useState(null);

  const handleDispose = async () => {
    if (!isConnected || !address) {
      setStatus({ type: "error", message: "Please connect your wallet" });
      return;
    }

    if (weight <= 0) {
      setStatus({ type: "error", message: "Please enter a valid weight" });
      return;
    }

    setIsLoading(true);
    setStatus({ type: "loading", message: "Processing waste disposal..." });
    setTxHash(null);

    try {
      // Call the reward function
      const hash = await walletClient.writeContract({
        address: REWARD_CONTRACT_ADDRESS,
        abi: REWARD_CONTRACT_ABI,
        functionName: "rewardUser",
        args: [address, selectedMaterial, BigInt(weight)],
        account: address,
      });

      setTxHash(hash);
      setStatus({
        type: "loading",
        message: "Waiting for confirmation...",
      });

      // Wait for transaction confirmation
      await publicClient.waitForTransactionReceipt({
        hash,
        confirmations: 1,
        timeout: 60000,
      });

      setStatus({
        type: "success",
        message: "🎉 Waste disposed! Tokens rewarded!",
      });

      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error("Disposal error:", error);

      let errorMessage = "Transaction failed. Please try again.";
      if (error.message.includes("User rejected")) {
        errorMessage = "Transaction rejected by user";
      } else if (error.message.includes("insufficient funds")) {
        errorMessage = "Insufficient funds for gas";
      }

      setStatus({ type: "error", message: errorMessage });

      if (onError) {
        onError(error);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="dispose-button-card card">
      <h2 className="card-title">🗑️ Dispose Waste</h2>

      <p style={{ marginBottom: "20px", color: "#999", fontSize: "12px" }}>
        Submit your waste to the blockchain and earn BINKS tokens instantly!
      </p>

      <button
        className="btn btn-dispose"
        onClick={handleDispose}
        disabled={!isConnected || isLoading || weight <= 0}
      >
        {isLoading ? (
          <>
            <span className="spinner"></span>
            Processing...
          </>
        ) : (
          "Dispose & Earn Tokens"
        )}
      </button>

      {status && (
        <div className={`status status-${status.type}`}>
          <div>{status.message}</div>
          {txHash && (
            <div className="tx-hash">
              TX: <code>{txHash}</code>
            </div>
          )}
        </div>
      )}

      <div className="disposal-info">
        <div style={{ marginBottom: "10px" }}>
          <strong>Status:</strong>
          {isConnected ? (
            <span style={{ marginLeft: "10px", color: "var(--success-color)" }}>
              ✓ Wallet Connected
            </span>
          ) : (
            <span style={{ marginLeft: "10px", color: "var(--error-color)" }}>
              ✗ Wallet Not Connected
            </span>
          )}
        </div>
        <div>
          <strong>Address:</strong>
          {address ? (
            <span style={{ marginLeft: "10px", fontSize: "12px", fontFamily: "monospace" }}>
              {address.substring(0, 6)}...{address.substring(-4)}
            </span>
          ) : (
            <span style={{ marginLeft: "10px", color: "#999" }}>Not connected</span>
          )}
        </div>
      </div>
    </div>
  );
}
