import React, { useEffect, useState } from "react";
import { downloadCSV } from "../utils/exportCsv.js";

export default function CompPlanner({ onRegister }) {
  const [avgTicket, setAvgTicket] = useState("85");
  const [tipsPerGroom, setTips] = useState("10");
  const [groomsPerDay, setGPD] = useState("8");
  const [daysPerMonth, setDPM] = useState("20");

  const [commissionPct, setComm] = useState("50");     // %
  const [hourlyRate, setHourly] = useState("18");      // $/hr
  const [hoursPerMonth, setHPM] = useState("160");     // hours
  const [employerTaxPct, setTaxPct] = useState("10");  // % on wages

  const t = parseFloat(tipsPerGroom || "0");
  const gpd = parseFloat(groomsPerDay || "0");
  const dpm = parseFloat(daysPerMonth || "0");
  const at = parseFloat(avgTicket || "0");
  const comm = Math.max(0, parseFloat(commissionPct || "0")) / 100;
  const hr = parseFloat(hourlyRate || "0");
  const hpm = parseFloat(hoursPerMonth || "0");
  const tax = Math.max(0, parseFloat(employerTaxPct || "0")) / 100;

  const monthlyGrooms = gpd * dpm;
  const monthlyRevenue = at * monthlyGrooms;
  const monthlyTips = t * monthlyGrooms;

  // Commission model
  const groomerPay_comm = (monthlyRevenue * comm) + monthlyTips;
  const employerCost_comm = groomerPay_comm * (1 + tax); // taxes/benefits on wages/commission portion only
  const payrollPct_comm = monthlyRevenue > 0 ? (employerCost_comm / monthlyRevenue) * 100 : 0;

  // Hourly model
  const wages_hourly = hr * hpm;
  const groomerPay_hourly = wages_hourly + monthlyTips;
  const employerCost_hourly = wages_hourly * (1 + tax) + monthlyTips; // tips are usually pass-through
  const payrollPct_hourly = monthlyRevenue > 0 ? (employerCost_hourly / monthlyRevenue) * 100 : 0;

  function rows() {
    return [
      ["Avg Ticket", avgTicket],
      ["Tips per Groom", tipsPerGroom],
      ["Grooms per Day", groomsPerDay],
      ["Days per Month", daysPerMonth],
      ["Monthly Grooms", monthlyGrooms.toFixed(0)],
      ["Monthly Revenue", monthlyRevenue.toFixed(2)],
      ["Monthly Tips", monthlyTips.toFixed(2)],
      [],
      ["Commission %", commissionPct + "%"],
      ["Groomer Pay (Commission Model)", groomerPay_comm.toFixed(2)],
      ["Employer Cost (Commission Model)", employerCost_comm.toFixed(2)],
      ["Payroll % of Revenue (Commission)", payrollPct_comm.toFixed(1) + "%"],
      [],
      ["Hourly Rate", hourlyRate],
      ["Hours per Month", hoursPerMonth],
      ["Groomer Pay (Hourly Model)", groomerPay_hourly.toFixed(2)],
      ["Employer Cost (Hourly Model)", employerCost_hourly.toFixed(2)],
      ["Payroll % of Revenue (Hourly)", payrollPct_hourly.toFixed(1) + "%"],
    ];
  }

  function exportCSV() {
    downloadCSV("comp-planner.csv", [["Commission vs Hourly Pay"], ...rows()]);
  }

  useEffect(() => { onRegister && onRegister(rows); }, [
    avgTicket, tipsPerGroom, groomsPerDay, daysPerMonth,
    commissionPct, hourlyRate, hoursPerMonth, employerTaxPct
  ]);

  return (
    <div>
      <h2>Commission vs Hourly Pay Planner</h2>

      <Field label="Average Ticket ($)" v={avgTicket} set={setAvgTicket} ph="85" />
      <Field label="Tips per Groom ($)" v={tipsPerGroom} set={setTips} ph="10" />
      <Field label="Grooms per Day" v={groomsPerDay} set={setGPD} ph="8" />
      <Field label="Days per Month" v={daysPerMonth} set={setDPM} ph="20" />

      <Field label="Commission %" v={commissionPct} set={setComm} ph="50" />
      <Field label="Hourly Rate ($/hr)" v={hourlyRate} set={setHourly} ph="18" />
      <Field label="Hours per Month" v={hoursPerMonth} set={setHPM} ph="160" />
      <Field label="Employer Taxes/Benefits %" v={employerTaxPct} set={setTaxPct} ph="10" />

      <button onClick={exportCSV} style={btn}>Export CSV</button>

      <Card>
        <Row k="Monthly Grooms" v={monthlyGrooms.toFixed(0)} />
        <Row k="Monthly Revenue" v={`$${monthlyRevenue.toFixed(2)}`} />
        <Row k="Monthly Tips" v={`$${monthlyTips.toFixed(2)}`} />
      </Card>

      <Card title="Commission Model">
        <Row k="Groomer Pay" v={`$${groomerPay_comm.toFixed(2)}`} />
        <Row k="Employer Cost (incl. tax/benefits)" v={`$${employerCost_comm.toFixed(2)}`} />
        <Row k="Payroll % of Revenue" v={`${payrollPct_comm.toFixed(1)}%`} />
      </Card>

      <Card title="Hourly Model">
        <Row k="Groomer Pay" v={`$${groomerPay_hourly.toFixed(2)}`} />
        <Row k="Employer Cost (incl. tax/benefits)" v={`$${employerCost_hourly.toFixed(2)}`} />
        <Row k="Payroll % of Revenue" v={`${payrollPct_hourly.toFixed(1)}%`} />
      </Card>

      <Tip>Compare payroll % to your target. If both are high, adjust average ticket, throughput, or benefits structure.</Tip>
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
