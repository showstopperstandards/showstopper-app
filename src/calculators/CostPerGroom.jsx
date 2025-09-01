import React, { useEffect, useState } from "react";
import { downloadCSV } from "../utils/exportCsv.js";

export default function CostPerGroom({ onRegister }) {
  const [consumables, setCons] = useState("5");      // per groom
  const [avgTimeHrs, setTime] = useState("1.0");     // hours per groom
  const [laborPerHour, setLabor] = useState("20");   // fully loaded (wages+taxes)
  const [overheadMonthly, setOver] = useState("7000");
  const [groomsMonthly, setGM] = useState("160");
  const [targetProfitPct, setTargetPct] = useState("20"); // desired margin

  const c = parseFloat(consumables || "0");
  const t = Math.max(0, parseFloat(avgTimeHrs || "0"));
  const l = Math.max(0, parseFloat(laborPerHour || "0"));
  const om = Math.max(0, parseFloat(overheadMonthly || "0"));
  const gm = Math.max(1, parseFloat(groomsMonthly || "1"));
  const target = Math.max(0, parseFloat(targetProfitPct || "0")) / 100;

  const laborPerGroom = t * l;
  const overheadPerGroom = om / gm;
  const costPerGroom = c + laborPerGroom + overheadPerGroom;
  const minPriceForTarget = target < 0.99 ? costPerGroom / (1 - target) : costPerGroom;

  function rows() {
    return [
      ["Consumables per Groom", consumables],
      ["Avg Time per Groom (hrs)", avgTimeHrs],
      ["Labor Cost per Hour (loaded)", laborPerHour],
      ["Overhead per Month", overheadMonthly],
      ["Grooms per Month", groomsMonthly],
      ["Target Profit %", targetProfitPct + "%"],
      [],
      ["Labor per Groom", laborPerGroom.toFixed(2)],
      ["Overhead per Groom", overheadPerGroom.toFixed(2)],
      ["Cost per Groom", costPerGroom.toFixed(2)],
      ["Minimum Price for Target Margin", minPriceForTarget.toFixed(2)],
    ];
  }

  function exportCSV() {
    downloadCSV("cost-per-groom.csv", [["Cost per Groom"], ...rows()]);
  }

  useEffect(() => { onRegister && onRegister(rows); }, [
    consumables, avgTimeHrs, laborPerHour, overheadMonthly, groomsMonthly, targetProfitPct
  ]);

  return (
    <div>
      <h2>Cost per Groom</h2>

      <Field label="Consumables per Groom ($)" v={consumables} set={setCons} ph="5" />
      <Field label="Average Time per Groom (hours)" v={avgTimeHrs} set={setTime} ph="1.0" />
      <Field label="Labor Cost per Hour (loaded)" v={laborPerHour} set={setLabor} ph="20" />
      <Field label="Overhead per Month ($)" v={overheadMonthly} set={setOver} ph="7000" />
      <Field label="Grooms per Month" v={groomsMonthly} set={setGM} ph="160" />
      <Field label="Target Profit %" v={targetProfitPct} set={setTargetPct} ph="20" />

      <button onClick={exportCSV} style={btn}>Export CSV</button>

      <Card>
        <Row k="Labor per Groom" v={`$${laborPerGroom.toFixed(2)}`} />
        <Row k="Overhead per Groom" v={`$${overheadPerGroom.toFixed(2)}`} />
        <Row k="Cost per Groom" v={`$${costPerGroom.toFixed(2)}`} />
        <Row k="Minimum Price for Target Margin" v={`$${minPriceForTarget.toFixed(2)}`} />
      </Card>

      <Tip>Use this to set your floor price and protect margins.</Tip>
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
function Card({children}) { return <div style={card}>{children}</div>; }
function Tip({children}) { return <div style={{fontSize:12, opacity:.8, marginTop:8}}>{children}</div>; }

const inputStyle = { width:"100%", padding:"8px", borderRadius:8, border:"1px solid #333", background:"#141419", color:"#fff" };
const row = { display:"flex", justifyContent:"space-between", background:"#1b1b20", border:"1px solid #333", borderRadius:12, padding:12, marginTop:8 };
const card = { background:"#1b1b20", border:"1px solid #333", borderRadius:12, padding:12, marginTop:10 };
const btn = { margin:"8px 0", padding:"8px 12px", borderRadius:12, border:"1px solid #333", background:"#7a3cff", color:"#fff", cursor:"pointer", fontWeight:700 };
