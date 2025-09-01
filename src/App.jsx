import React, { useState } from "react";
import MasterFinancial from "./calculators/MasterFinancial.jsx";
import ProfitMargin from "./calculators/ProfitMargin.jsx";
import BreakEven from "./calculators/BreakEven.jsx";
import CostPerHour from "./calculators/CostPerHour.jsx";
import CompPlanner from "./calculators/CompPlanner.jsx";
import CostPerGroom from "./calculators/CostPerGroom.jsx";
import PriceIncrease from "./calculators/PriceIncrease.jsx";
import PayrollTarget from "./calculators/PayrollTarget.jsx";

// ✅ Case-sensitive fixed imports
import { downloadCSV } from "./utils/exportCsv.js";
import { downloadPDF } from "./utils/exportPdf.js";
import { downloadXLSX } from "./utils/exportXlsx.js";

export default function App() {
  const [activeTab, setActiveTab] = useState("Master Financial");

  const calculators = {
    "Master Financial": <MasterFinancial />,
    "Profit Margin": <ProfitMargin />,
    "Break-Even": <BreakEven />,
    "Cost vs Income per Hour": <CostPerHour />,
    "Commission vs Hourly Pay": <CompPlanner />,
    "Cost per Groom": <CostPerGroom />,
    "Price Increase Simulator": <PriceIncrease />,
    "Payroll Target Planner": <PayrollTarget />,
  };

  const handleExport = (type) => {
    // collect data from calculators later
    const rows = [{ Example: "Data", Goes: "Here" }];

    if (type === "csv") downloadCSV("showstopper-data.csv", rows);
    if (type === "pdf") downloadPDF("showstopper-data.pdf", rows);
    if (type === "xlsx") downloadXLSX("showstopper-data.xlsx", rows);
  };

  const tabBtn = {
    background: "#111",
    border: "1px solid #333",
    borderRadius: "20px",
    padding: "8px 15px",
    margin: "5px",
    cursor: "pointer",
    fontSize: "14px",
    color: "white",
  };

  const tabBtnActive = {
    ...tabBtn,
    borderColor: "#7a3cff",
    boxShadow: "0 0 2px rgba(122,60,255,.25) inset",
  };

  return (
    <div
      style={{
        background: "#000",
        color: "#fff",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
        padding: "20px",
      }}
    >
      <h1 style={{ color: "white" }}>
        <span style={{ color: "#e639ff" }}>Show</span>
        <span style={{ color: "#ff914d" }}>Stopper</span> Calculators
      </h1>

      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={() => handleExport("csv")}
          style={{
            background: "#7a3cff",
            color: "#fff",
            padding: "10px 20px",
            marginRight: "10px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Export All (CSV)
        </button>
        <button
          onClick={() => handleExport("pdf")}
          style={{
            background: "#7a3cff",
            color: "#fff",
            padding: "10px 20px",
            marginRight: "10px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Export All (PDF)
        </button>
        <button
          onClick={() => handleExport("xlsx")}
          style={{
            background: "#7a3cff",
            color: "#fff",
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Export All (Excel)
        </button>
      </div>

      <div>
        {Object.keys(calculators).map((tab) => (
          <button
            key={tab}
            style={activeTab === tab ? tabBtnActive : tabBtn}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div style={{ marginTop: "20px", padding: "20px", background: "#111" }}>
        {calculators[activeTab]}
      </div>
    </div>
  );
}
