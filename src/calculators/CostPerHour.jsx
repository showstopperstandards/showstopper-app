import React, { useEffect, useState } from "react";
import { downloadCSV } from "../utils/exportCsv.js";

export default function CostPerHour({ onRegister }) {
  const [monthlyRevenue, setRevenue] = useState("40000");
  const [expenses, setExpenses] = useState("7000");
  const [payroll, setPayroll] = useState("23250");
  const [hoursPerMonth, setHours] = useState("160");

  const r = parseFloat(monthlyRevenue || "0");
  const e = parseFloat(expenses || "0");
  const p = parseFloat(payroll || "0");
  const h = Math.max(1, parseFloat(hoursPerMonth || "1"));

  const incomePerHour = r / h;
  const costPerHour = (e + p) / h;
  const profitPerHour = incomePerHour - costPerHour;
  const costSharePct = incomePerHour > 0 ? (costPerHour / incomePerHour) * 100 : 0;

  function rows() {
    return [
      ["Monthly Revenue", monthlyRevenue],
      ["Monthly Expenses (non-payroll)", expenses],
      ["Monthly Payroll (incl. taxes)", payroll],
      ["Service Hours / month", hoursPerMonth],
      [],
      ["Income per Hour", incomePerHour.toFixed(2)],
      ["Operating Cost per Hour", costPerHour.toFixed(2)],
      ["Profit per Hour", profitPerHour.toFixed(2)],
      ["Cost Share of Income per Hour", `${costSharePct.toFixed(1)}%`],
    ];
  }

  function exportCSV() {
    downloadCSV("cost-vs-income-per-hour.csv", [["Cost vs Income per Hour"], ...rows()]);
  }

  useEffect(() => {
    onRegister && onRegister(rows);
  }, [monthlyRevenue, expenses, payroll, hoursPerMonth]);

  return (
    <div>
      <h2>Cost of Operations per Hour vs Income</h2>

      <Field label="Monthly Revenue ($)" v={monthlyRevenue} set={setRevenue} ph="40000" />
      <Field label="Monthly Expenses (non-payroll)" v={expenses} set={setExpenses} ph="7000" />
      <Field label="Monthly Payroll (incl. taxes)" v={payroll} set={setPayroll} ph="23250" />
      <Field label="Total Service Hours / Month (team)" v={hoursPerMonth} set={setHours} ph="160" />

      <button onClick={exportCSV} style={btn}>Export CSV</button>

      <ResultRow k="Income per Hour" v={`$${incomePerHour.toFixed(2)}`} />
      <ResultRow k="Operating Cost per Hour" v={`$${costPerHour.toFixed(2)}`} />
      <ResultRow k="Profit per Hour" v={`$${profitPerHour.toFixed(2)}`} />
      <ResultRow k="Cost Share of Income per Hour" v={`${costSharePct.toFixed(1)}%`} />

      <Tip>
        If costs per hour are close to income per hour, increase average ticket, improve efficiency, or reduce costs.
      </Tip>
    </div>
  );
}

function Field({ label, v, set, ph }) {
  return (
    <label style={{ display: "block", margin: "8px 0" }}>
      {label}
      <br />
      <input
        value={v}
        onChange={e => set(e.target.value)}
        placeholder={ph}
        style={inputStyle}
      />
    </label>
  );
}

function ResultRow({ k, v }) {
  return (
    <div style={row}>
      <span>{k}</span>
      <strong>{v}</strong>
    </div>
  );
}

function Tip({ children }) {
  return (
    <div style={{ fontSize: 12, opacity: 0.8, marginTop: 8 }}>
      {children}
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "8px",
  borderRadius: 8,
  border: "1px solid #333",
  background: "#141419",
  color: "#fff"
};
const row = {
  display: "flex",
  justifyContent: "space-between",
  background: "#1b1b20",
  border: "1px solid #333",
  borderRadius: 12,
  padding: 12,
  marginTop: 8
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
