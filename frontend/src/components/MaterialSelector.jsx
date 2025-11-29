import React, { useState, useEffect } from "react";
import { usePublicClient } from "wagmi";
import { MATERIALS, REWARD_CONTRACT_ADDRESS, REWARD_CONTRACT_ABI } from "../config/wagmi";
import "../styles/MaterialSelector.css";

export default function MaterialSelector({ onMaterialSelect, onWeightChange }) {
  const [selectedMaterial, setSelectedMaterial] = useState(MATERIALS[0].value);
  const [weight, setWeight] = useState(500); // Default 500 grams
  const [estimatedReward, setEstimatedReward] = useState("0");
  const publicClient = usePublicClient();

  // Material metadata
  const currentMaterial = MATERIALS.find((m) => m.value === selectedMaterial);

  // Calculate estimated reward whenever material or weight changes
  useEffect(() => {
    const calculateReward = async () => {
      if (!publicClient || !weight || weight <= 0) {
        setEstimatedReward("0");
        return;
      }

      try {
        const result = await publicClient.readContract({
          address: REWARD_CONTRACT_ADDRESS,
          abi: REWARD_CONTRACT_ABI,
          functionName: "calculateReward",
          args: [selectedMaterial, BigInt(weight)],
        });

        // Convert from wei to BINKS (divide by 10^18)
        const rewardInBinks = Number(result) / 1e18;
        setEstimatedReward(rewardInBinks.toFixed(2));
      } catch (error) {
        console.error("Error calculating reward:", error);
        setEstimatedReward("0");
      }
    };

    calculateReward();
  }, [selectedMaterial, weight, publicClient]);

  const handleMaterialChange = (materialValue) => {
    setSelectedMaterial(materialValue);
    onMaterialSelect(materialValue);
  };

  const handleWeightChange = (e) => {
    const value = parseInt(e.target.value) || 0;
    setWeight(value);
    onWeightChange(value);
  };

  return (
    <div className="material-selector-card card">
      <h2 className="card-title">♻️ Select Waste Material</h2>

      <div className="form-group">
        <label className="form-label">Material Type</label>
        <div className="material-grid">
          {MATERIALS.map((material) => (
            <div
              key={material.value}
              className={`material-option ${
                selectedMaterial === material.value ? "selected" : ""
              }`}
              onClick={() => handleMaterialChange(material.value)}
            >
              <div className="material-name">{material.label}</div>
              <div className="material-tokens">{material.tokensPerKg} BINKS/kg</div>
            </div>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Weight in Grams</label>
        <div className="weight-input-group">
          <input
            type="number"
            value={weight}
            onChange={handleWeightChange}
            min="1"
            max="100000"
            placeholder="Enter weight in grams"
          />
          <span className="weight-unit">g</span>
        </div>
      </div>

      {currentMaterial && (
        <div className="material-info">
          <strong>{currentMaterial.label}</strong> waste will reward you with:
          <div className="reward-preview">{estimatedReward} BINKS</div>
          <div style={{ fontSize: "11px", marginTop: "10px", color: "#999" }}>
            Formula: 10 (base) × {(weight / 1000).toFixed(2)} kg ×{" "}
            {currentMaterial.impactScore} (impact score)
          </div>
        </div>
      )}
    </div>
  );
}
