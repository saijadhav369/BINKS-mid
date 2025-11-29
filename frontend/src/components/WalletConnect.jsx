import React from "react";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import "../styles/WalletConnect.css";

export default function WalletConnect() {
  return (
    <div className="wallet-connect-container">
      <ConnectButton />
    </div>
  );
}
