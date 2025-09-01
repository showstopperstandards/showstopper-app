import React, { useEffect, useState } from "react";
import { downloadCSV } from "../utils/exportCsv.js";

export default function PriceIncrease({ onRegister }) {
  const [currentAvg, setCurr] = useState("85");
  const [groomsPerMonth, setGrooms] = useState("160");
  const [increasePct, setInc] = useState("10");    // %
  const [retentionPct, setRet] = useState("95");   // % of clients kept
  const [expenses, setExp] = useState("7000");
  const [payroll, setPay] = useState("23250");

  const avg = parseFloat(currentAvg || "0");
  const g = parseFloat(groomsPerMonth || "0");
  const inc = Math.max(0, parseFloat(increasePct || "0")) / 100;
  const ret = Math.max(0, Math.min(100, parseFloat(retentionPct || "0"))) / 100;
  const e = parseFloat(expenses || "0");
  const p = parseFloat(payroll || "0");

  const currRevenue = avg * g;
  const newAvg = avg * (1 + inc);
  const newGrooms = g * ret;
  const newRevenue = newAvg * newGrooms;

  const currProfit = currRevenue - (e + p);
  const newProfit = newRevenue - (e + p);
  const currProfitPct = currRevenue > 0 ? (currProfit / currRevenue) * 100 : 0;
  const newProfitPct = newRevenue > 0 ? (newProfit / newRevenue) * 100 : 0;

  const deltaRevenue = newRevenue - currRevenue;
  const deltaProfit = newProfit - currProfit;

  function rows() {
    return [
      ["Current Avg Ticket", currentAvg],
      ["Grooms per Month", groomsPerMonth],
      ["Price Increase %", increasePct + "%"],
      ["Retention after Increase %", retentionPct + "%"],
      ["Monthly Expenses (non-payroll)", expenses],
      ["Monthly Payroll (incl. taxes)", payroll],
      [],
      ["Current Revenue", currRevenue.toFixed(2)],
      ["New Avg Ticket", newAvg.toFixed(2)],
      ["New Grooms (retained)", newGrooms.toFixed(0)],
      ["New Revenue", newRevenue.toFixed(2)],
      ["Current Profit", currProfit.toFixed(2)],
      ["New Profit", newProfit.toFixed(2)],
      ["Current Profit %", `${currProfitPct.toFixed(1)}%`],
      ["New Profit %", `${newProfitPct.toFixed(1)}%`],
      ["Change in Revenue", deltaRevenue.toFixed(2)],
      ["Change in Profit", deltaProfit.toFixed(2)],
    ];
  }

  function exportCSV() {
    downloadCSV("price-increase-simulator.csv", [["Price Increase Simulator"], ...rows()]);
  }

  useEffect(() => { onRegister && onRegister(rows); }, [
    currentAvg, groomsPerMonth, increasePct, retentionPct, expenses, payroll
  ]);

  return (
    <div>
      <h2>Price Increase Simulator</h2>

      <Field label="Current Avg Ticket ($)" v={currentAvg} set={setCurr} ph="85" />
      <Field label="Grooms per Month" v={groomsPerMonth} set={setGrooms} ph="160" />
      <Field label="Price Increase %" v={increasePct} set={setInc} ph="10" />
      <Field label="Retention after Increase %" v={retentionPct} set={setRet} ph="95" />
      <Field label="Monthly Expenses (non-payroll) $" v={expenses} set={setExp} ph="7000" />
      <Field label="Monthly Payroll (incl. taxes) $" v={payroll} set={setPay} ph="23250" />

      <button onClick={exportCSV} style={btn}>Export CSV</button>

      <Card>
        <Row k="Current Revenue" v={`$${currRevenue.toFixed(2)}`} />
        <Row k="New Avg Ticket" v={`$${newAvg.toFixed(2)}`} />
        <Row k="New Grooms (retained)" v={newGrooms.toFixed(0)} />
        <Row k="New Revenue" v={`$${newRevenue.toFixed(2)}`} />
        <Row k="Change in Revenue" v={`$${deltaRevenue.toFixed(2)}`} />
      </Card>

      <Card title="Profit Impact">
        <Row k="Current Profit" v={`$${currProfit.toFixed(2)}`} />
        <Row k="New Profit" v={`$${newProfit.toFixed(2)}`} />
        <Row k="Current Profit %" v={`${currProfitPct.toFixed(1)}%`} />
        <Row k="New Profit %" v={`${newProfitPct.toFixed(1)}%`} />
        <Row k="Change in Profit" v={`$${deltaProfit.toFixed(2)}`} />
      </Card>

      <Tip>Use a conservative retention (like 90–95%) to model some churn with price increases.</Tip>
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
function Card({title, children}) {
  return <div style={card}>
    {title && <div style={{fontWeight:700, marginBottom:6}}>{title}</div>}
    {children}
  </div>;
}
function Tip({children}) { return <div style={{fontSize:12, opacity:.8, marginTop:8}}>{children}</div>; }

const inputStyle = { width:"100%", padding:"8px", borderRadius:8, border:"1px solid #333", background:"#141419", color:"#fff" };
const row = { display:"flex", justifyContent:"space-between", background:"#1b1b20", border:"1px solid #333", borderRadius:12, padding:12, marginTop:8 };
const card = { background:"#1b1b20", border:"1px solid #333", borderRadius:12, padding:12, marginTop:10 };
const btn = { margin:"8px 0", padding:"8px 12px", borderRadius:12, border:"1px solid #333", background:"#7a3cff", color:"#fff", cursor:"pointer", fontWeight:700 };
