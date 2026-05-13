import React from "react";

interface BlinkingDotProps {
  top: string;   // can be percentage (e.g. "40%") or px (e.g. "120px")
  left: string;  // same as above
  color?: string; // default red if not provided
}

const BlinkingDot: React.FC<BlinkingDotProps> = ({ top, left, color = "red" }) => (
  <div
    className="absolute rounded-full animate-pulse"
    style={{
      position: "absolute",
      top,
      left,
      width: "14px",
      height: "14px",
      backgroundColor: color,
      transform: "translate(-50%, -50%)", // centers the dot exactly
      boxShadow: "0 0 8px rgba(255,255,255,0.7)", // subtle glow
    }}
  />
);

export default BlinkingDot;
