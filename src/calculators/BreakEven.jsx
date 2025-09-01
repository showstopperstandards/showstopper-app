import React, { useEffect, useState } from "react";
import { downloadCSV } from "../utils/exportCsv.js";

export default function BreakEven({ onRegister }) {
  const [expenses, setExpenses] = useState("7000");
  const [payroll, setPayroll] = useState("23250");
  const [avgPrice, setAvgPrice] = useState("85");

  const e = parseFloat(expenses || "0");
  const p = parseFloat(payroll || "0");
  const a = Math.max(1, parseFloat(avgPrice || "1"));

  const totalCost = e + p;
  const groomsNeeded = totalCost / a;

  function rows() {
    return [
      ["Monthly Expenses (non-payroll)", expenses],
      ["Monthly Payroll (incl. taxes)", payroll],
      ["Average Price per Groom", avgPrice],
      [],
      ["Total Monthly Costs", totalCost.toFixed(2)],
      ["Break-Even Grooms Needed", groomsNeeded.toFixed(0)],
    ];
  }

  function exportCSV() {
    downloadCSV("break-even.csv", [["Break-Even"], ...rows()]);
  }

  useEffect(() => {
    onRegister && onRegister(rows);
  }, [expenses, payroll, avgPrice]);

  return (
    <div>
      <h2>Break-Even Calculator</h2>

      <Field label="Monthly Expenses (non-payroll)" v={expenses} set={setExpenses} ph="7000" />
      <Field label="Monthly Payroll (incl. taxes)" v={payroll} set={setPayroll} ph="23250" />
      <Field label="Average Price per Groom" v={avgPrice} set={setAvgPrice} ph="85" />

      <button onClick={exportCSV} style={btn}>Export CSV</button>

      <Row k="Total Monthly Costs" v={`$${totalCost.toLocaleString()}`} />
      <Row k="Break-Even Grooms Needed" v={`${groomsNeeded.toFixed(0)} grooms`} />

      <Tip>Use this to set minimum booking goals. Anything above break-even contributes to profit.</Tip>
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

function Row({k,v}) { return <div style={row}><span>{k}</span><strong>{v}</strong></div>; }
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
