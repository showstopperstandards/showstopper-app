import React, { useEffect, useState } from "react";
import { downloadCSV } from "../utils/exportCsv.js";

export default function ProfitMargin({ onRegister }) {
  const [targetPct, setTargetPct] = useState("20");
  const [expenses, setExpenses] = useState("7000");
  const [payroll, setPayroll] = useState("23250");
  const [hours, setHours] = useState("160");

  const t = parseFloat(targetPct || "0")/100;
  const e = parseFloat(expenses || "0");
  const p = parseFloat(payroll || "0");
  const h = Math.max(1, parseFloat(hours || "1"));

  const revenueReq  = (e + p) / Math.max(0.01, (1 - t));
  const profit      = revenueReq * t;
  const revPerHour  = revenueReq / h;

  function rows() {
    return [
      ["Target Profit %", targetPct],
      ["Monthly Expenses (non-payroll)", expenses],
      ["Monthly Payroll (incl. taxes)", payroll],
      ["Service Hours / month", hours],
      [],
      ["Required Monthly Revenue", revenueReq.toFixed(0)],
      ["Expected Profit (at target)", profit.toFixed(0)],
      ["Suggested Revenue / Hour", revPerHour.toFixed(2)],
    ];
  }

  function exportCSV() {
    downloadCSV("profit-margin.csv", [["Profit Margin Planner"], ...rows()]);
  }

  useEffect(() => {
    onRegister && onRegister(rows);
  }, [targetPct, expenses, payroll, hours]);

  return (
    <div>
      <h2>Profit Margin Planner</h2>

      <Field label="Target Profit %" v={targetPct} set={setTargetPct} ph="20" />
      <Field label="Monthly Expenses (non-payroll)" v={expenses} set={setExpenses} ph="7000" />
      <Field label="Monthly Payroll (incl. taxes)" v={payroll} set={setPayroll} ph="23250" />
      <Field label="Total Service Hours / month (team)" v={hours} set={setHours} ph="160" />

      <button onClick={exportCSV} style={btn}>Export CSV</button>

      <Row k="Required Monthly Revenue" v={`$${revenueReq.toFixed(0)}`} />
      <Row k="Expected Profit (at target)" v={`$${profit.toFixed(0)}`} />
      <Row k="Suggested Revenue / Hour" v={`$${revPerHour.toFixed(2)}`} />

      <Tip>Use revenue/hour to guide pricing or throughput.</Tip>
    </div>
  );
}

function Field({label, v, set, ph}) {
  return (
    <label style={{display:"block", margin:"8px 0"}}>
      {label}<br/>
      <input value={v} onChange={e=>set(e.target.value)} placeholder={ph} style={inputStyle} />
    </label>
  );
}

function Row({k,v}) {
  return <div style={row}><span>{k}</span><strong>{v}</strong></div>;
}
function Tip({children}) { return <div style={{fontSize:12, opacity:.8, marginTop:8}}>{children}</div>; }

const inputStyle = { width:"100%", padding:"8px", borderRadius:8, border:"1px solid #333", background:"#141419", color:"#fff" };
const row = { display:"flex", justifyContent:"space-between", background:"#1b1b20", border:"1px solid #333", borderRadius:12, padding:12, marginTop:8 };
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

