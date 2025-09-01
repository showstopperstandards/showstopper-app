import React, { useEffect, useState } from "react";
import { downloadCSV } from "../utils/exportCsv.js";

export default function PayrollTarget({ onRegister }) {
  const [revenue, setRevenue] = useState("40000");
  const [payroll, setPayroll] = useState("23250");
  const [groomsPerMonth, setGrooms] = useState("160");
  const [targetPct, setTargetPct] = useState("40"); // desired payroll % of revenue

  const r = Math.max(0, parseFloat(revenue || "0"));
  const p = Math.max(0, parseFloat(payroll || "0"));
  const g = Math.max(1, parseFloat(groomsPerMonth || "1"));
  const t = Math.max(1, Math.min(99, parseFloat(targetPct || "0"))); // keep sane
  const tDec = t / 100;

  const currentPct = r > 0 ? (p / r) * 100 : 0;

  // Path A: Keep payroll constant, raise revenue
  const revenueNeeded = p / tDec;                         // revenue so that p = t% of revenue
  const deltaRevenue = revenueNeeded - r;
  const avgTicketNeeded = revenueNeeded / g;              // if grooms stay same

  // Path B: Keep revenue constant, reduce payroll
  const payrollMax = r * tDec;
  const payrollCutNeeded = Math.max(0, p - payrollMax);

  // Path C: Keep revenue per groom target (optional derived)
  const currentAvg = r / g;
  const newAvgNeeded = avgTicketNeeded;                   // same as Path A’s avg target

  function rows() {
    return [
      ["Monthly Revenue (current)", revenue],
      ["Monthly Payroll (current)", payroll],
      ["Grooms per Month", groomsPerMonth],
      ["Target Payroll % of Revenue", targetPct + "%"],
      [],
      ["Current Payroll %", `${currentPct.toFixed(1)}%`],
      [],
      ["Path A: Revenue Needed (keep payroll)", revenueNeeded.toFixed(2)],
      ["Revenue Increase Needed", deltaRevenue.toFixed(2)],
      ["Avg Ticket Needed (if grooms stay same)", newAvgNeeded.toFixed(2)],
      [],
      ["Path B: Max Payroll at Current Revenue", payrollMax.toFixed(2)],
      ["Payroll Reduction Needed", payrollCutNeeded.toFixed(2)],
      [],
      ["Current Avg Ticket", currentAvg.toFixed(2)],
    ];
  }

  function exportCSV() {
    downloadCSV("payroll-target-planner.csv", [["Payroll Target Planner"], ...rows()]);
  }

  useEffect(() => { onRegister && onRegister(rows); }, [
    revenue, payroll, groomsPerMonth, targetPct
  ]);

  return (
    <div>
      <h2>Payroll Target Planner</h2>

      <Field label="Monthly Revenue ($)" v={revenue} set={setRevenue} ph="40000" />
      <Field label="Monthly Payroll ($)" v={payroll} set={setPayroll} ph="23250" />
      <Field label="Grooms per Month" v={groomsPerMonth} set={setGrooms} ph="160" />
      <Field label="Target Payroll % (of revenue)" v={targetPct} set={setTargetPct} ph="40" />

      <button onClick={exportCSV} style={btn}>Export CSV</button>

      <Card>
        <Row k="Current Payroll %" v={`${currentPct.toFixed(1)}%`} />
      </Card>

      <Card title="Path A — Keep payroll; raise revenue">
        <Row k="Revenue Needed" v={`$${revenueNeeded.toFixed(2)}`} />
        <Row k="Revenue Increase Needed" v={`$${deltaRevenue.toFixed(2)}`} />
        <Row k="Avg Ticket Needed (grooms same)" v={`$${newAvgNeeded.toFixed(2)}`} />
      </Card>

      <Card title="Path B — Keep revenue; reduce payroll">
        <Row k="Max Payroll at Target %" v={`$${payrollMax.toFixed(2)}`} />
        <Row k="Payroll Reduction Needed" v={`$${payrollCutNeeded.toFixed(2)}`} />
      </Card>

      <Tip>Pick the path that fits: raise average ticket, increase bookings, or adjust compensation/staffing to hit your target payroll %.</Tip>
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
