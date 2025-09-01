import React, { useEffect, useState } from "react";
import { downloadCSV } from "../utils/exportCsv.js";

export default function MasterFinancial({ onRegister }) {
  const [revenue, setRevenue] = useState("");
  const [expenses, setExpenses] = useState("");
  const [payroll, setPayroll] = useState("");

  const r = parseFloat(revenue || "0");
  const e = parseFloat(expenses || "0");
  const p = parseFloat(payroll || "0");

  const cost = e + p;
  const profit = r - cost;
  const expensePct = r > 0 ? (e / r) * 100 : 0;
  const payrollPct = r > 0 ? (p / r) * 100 : 0;
  const profitPct = r > 0 ? (profit / r) * 100 : 0;

  function rows() {
    return [
      ["Monthly Revenue", revenue],
      ["Monthly Expenses (non-payroll)", expenses],
      ["Monthly Payroll (incl. taxes)", payroll],
      [],
      ["Expense %", `${expensePct.toFixed(1)}%`],
      ["Payroll %", `${payrollPct.toFixed(1)}%`],
      ["Profit %", `${profitPct.toFixed(1)}%`],
      ["Total Profit", `$${profit.toLocaleString()}`],
    ];
  }

  function exportCSV() {
    downloadCSV("master-financial.csv", [["Master Financial"], ...rows()]);
  }

  // Register with parent so "Export All" can gather your rows
  useEffect(() => {
    onRegister && onRegister(rows);
  }, [revenue, expenses, payroll]); // re-register when values change

  return (
    <div>
      <h2>Master Financial</h2>
      <Field label="Monthly Revenue" v={revenue} set={setRevenue} ph="40000" />
      <Field label="Monthly Expenses (non-payroll)" v={expenses} set={setExpenses} ph="7000" />
      <Field label="Monthly Payroll (incl. taxes)" v={payroll} set={setPayroll} ph="23250" />

      <button onClick={exportCSV} style={btn}>Export CSV</button>

      <Results rows={[
        ["Expense %", `${expensePct.toFixed(1)}%`],
        ["Payroll %", `${payrollPct.toFixed(1)}%`],
        ["Profit %", `${profitPct.toFixed(1)}%`],
        ["Total Profit", `$${profit.toLocaleString()}`],
      ]} />

      <Tip>
        Goal: keep payroll &lt;= 40% of revenue. Trim non-essential costs if expenses are &gt; ~20% of revenue.
      </Tip>
    </div>
  );
}

function Field({ label, v, set, ph }) {
  return (
    <label style={{ display: "block", margin: "8px 0" }}>
      {label}<br/>
      <input
        value={v}
        onChange={e => set(e.target.value)}
        placeholder={ph}
        style={inputStyle}
      />
    </label>
  );
}

function Results({ rows }) {
  return (
    <div style={card}>
      {rows.map(([k, v]) => (
        <div key={k} style={{ display: "flex", justifyContent: "space-between", margin: "4px 0" }}>
          <span>{k}</span><strong>{v}</strong>
        </div>
      ))}
    </div>
  );
}

function Tip({ children }) {
  return <div style={{ fontSize: 12, opacity: 0.8, marginTop: 8 }}>{children}</div>;
}

const inputStyle = {
  width: "100%",
  padding: "8px",
  borderRadius: 8,
  border: "1px solid #333",
  background: "#141419",
  color: "#fff"
};
const card = {
  background: "#1b1b20",
  border: "1px solid #333",
  borderRadius: 12,
  padding: 12,
  marginTop: 10
};
const btn = {
  margin: "8px 0",
  padding: "8px 12px",
  borderRadius: 12,
  border: "1px solid #333",
  background: "#7a3cff",
  color: "#fff",
  cursor: "pointer",
  fontWeight: 700
};

