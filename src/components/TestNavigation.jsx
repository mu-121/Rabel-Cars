import React from "react";
import { useNavigate } from "react-router-dom";

export default function TestNavigation() {
  const navigate = useNavigate();

  const testNavigation = () => {
    console.log("🧪 Testing navigation to login...");
    navigate("/login");
  };

  return (
    <div
      style={{
        position: "fixed",
        top: "10px",
        right: "10px",
        zIndex: 9999,
        background: "red",
        color: "white",
        padding: "10px",
        borderRadius: "5px",
        cursor: "pointer",
      }}
      onClick={testNavigation}
    >
      Test Login Navigation
    </div>
  );
}
