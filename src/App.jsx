import React, { useRef, useState, useEffect } from "react";

/* ----- Calculators ----- */
import MasterFinancial from "./calculators/MasterFinancial.jsx";
import ProfitMargin from "./calculators/ProfitMargin.jsx";
import BreakEven from "./calculators/BreakEven.jsx";
import CostPerHour from "./calculators/CostPerHour.jsx";
import CompPlanner from "./calculators/CompPlanner.jsx";
import CostPerGroom from "./calculators/CostPerGroom.jsx";
import PriceIncrease from "./calculators/PriceIncrease.jsx";
import PayrollTarget from "./calculators/PayrollTarget.jsx";

/* ----- Exports ----- */
import { downloadCSV } from "./utils/exportCsv.js";
import { downloadPDF } from "./utils/exportPdf.js";
import { downloadXLSX } from "./utils/exportXlsx.js";

/* ----- Install-only landing modal ----- */
import InstallModal from "./InstallModal.jsx";

export default function App() {
  // Tabs (reorder to taste)
  const TABS = [
    { key: "master",   label: "Master Financial",           Comp: MasterFinancial },
    { key: "profit",   label: "Profit Margin",              Comp: ProfitMargin },
    { key: "breakeven",label: "Break-Even",                 Comp: BreakEven },
    { key: "cph",      label: "Cost vs Income per Hour",    Comp: CostPerHour },
    { key: "price",    label: "Price Increase Simulator",   Comp: PriceIncrease },
    { key: "cpg",      label: "Cost per Groom",             Comp: CostPerGroom },
    { key: "comp",     label: "Commission vs Hourly Pay",   Comp: CompPlanner },
    { key: "payroll",  label: "Payroll Target Planner",     Comp: PayrollTarget },
  ];

  const [tab, setTab] = useState("master");

  // Collectors that each calculator registers to feed CSV/PDF/Excel exports
  const collectorsRef = useRef({}); // { key: ()=>[["Label","Value"], ...] }
  function registerCollector(key, fn) {
    collectorsRef.current[key] = fn;
  }

  /* ---------------- Install-only landing ---------------- */
  const [showInstall, setShowInstall] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("install") === "1") {
      setShowInstall(true);
    }
  }, []);

  /* ---------------- Exports: CSV / PDF / Excel ---------------- */
  function exportAllCsv() {
    const out = [];
    TABS.forEach(({ key, label }) => {
      const collect = collectorsRef.current[key];
      if (collect) {
        if (out.length) out.push([]); // spacer
        out.push([label]);
        out.push(...collect());
      }
    });
    downloadCSV("showstopper-all-calculators.csv", out);
  }

  function exportAllPdf() {
    const sections = TABS.map(({ key, label }) => {
      const collect = collectorsRef.current[key];
      return { title: label, rows: collect ? collect() : [] };
    });
    downloadPDF("showstopper-report.pdf", sections);
  }

  function getVal(rows, labelFragment) {
    const hit = (rows || []).find(([k]) =>
      String(k).toLowerCase().includes(String(labelFragment).toLowerCase())
    );
    return hit ? String(hit[1] ?? "") : "";
  }

  function buildDashboard(sections) {
    const out = [["ShowStopper Calculators — Dashboard"], [""]];
    const byTitle = Object.fromEntries(sections.map(s => [s.title, s.rows || []]));
    function block(title, pairs) {
      out.push([title]);
      pairs.forEach(([k, v]) => out.push([k, v]));
      out.push([""]);
    }

    const master = byTitle["Master Financial"] || [];
    block("Master Financial", [
      ["Expense %",    getVal(master, "Expense %")],
      ["Payroll %",    getVal(master, "Payroll %")],
      ["Profit %",     getVal(master, "Profit %")],
      ["Total Profit", getVal(master, "Total Profit")],
    ]);

    const cph = byTitle["Cost vs Income per Hour"] || byTitle["Cost vs Income / Hour"] || [];
    block("Cost vs Income per Hour", [
      ["Income per Hour",         getVal(cph, "Income per Hour")],
      ["Operating Cost per Hour", getVal(cph, "Operating Cost per Hour")],
      ["Profit per Hour",         getVal(cph, "Profit per Hour")],
      ["Cost Share of Income",    getVal(cph, "Cost Share")],
    ]);

    const be  = byTitle["Break-Even"] || [];
    block("Break-Even", [
      ["Total Monthly Costs",      getVal(be, "Total Monthly Costs")],
      ["Break-Even Grooms Needed", getVal(be, "Break-Even Grooms")],
    ]);

    const cpg = byTitle["Cost per Groom"] || [];
    block("Cost per Groom", [
      ["Labor per Groom",            getVal(cpg, "Labor per Groom")],
      ["Overhead per Groom",         getVal(cpg, "Overhead per Groom")],
      ["Cost per Groom",             getVal(cpg, "Cost per Groom")],
      ["Min Price (Target Margin)",  getVal(cpg, "Minimum Price")],
    ]);

    const price = byTitle["Price Increase Simulator"] || [];
    block("Price Increase Simulator", [
      ["New Revenue",       getVal(price, "New Revenue")],
      ["New Profit",        getVal(price, "New Profit")],
      ["Change in Revenue", getVal(price, "Change in Revenue")],
      ["Change in Profit",  getVal(price, "Change in Profit")],
    ]);

    const comp = byTitle["Commission vs Hourly Pay"] || [];
    block("Commission vs Hourly Pay", [
      ["Payroll % (Commission)", getVal(comp, "Payroll % of Revenue (Commission)")],
      ["Payroll % (Hourly)",     getVal(comp, "Payroll % of Revenue (Hourly)")],
    ]);

    const pt = byTitle["Payroll Target Planner"] || [];
    block("Payroll Target Planner", [
      ["Current Payroll %",        getVal(pt, "Current Payroll %")],
      ["Revenue Needed",           getVal(pt, "Revenue Needed")],
      ["Payroll Reduction Needed", getVal(pt, "Payroll Reduction Needed")],
      ["Avg Ticket Needed",        getVal(pt, "Avg Ticket Needed")],
    ]);

    return out;
  }

  function exportAllXlsx() {
    const sections = TABS.map(({ key, label }) => {
      const collect = collectorsRef.current[key];
      return { title: label, rows: collect ? collect() : [] };
    });
    const dashboard = buildDashboard(sections);
    downloadXLSX("showstopper-dashboard.xlsx", sections, dashboard);
  }

  /* ---------------- Render ---------------- */
  const appDisabled = showInstall
    ? { filter: "blur(4px)", pointerEvents: "none", userSelect: "none" }
    : {};

  return (
    <div style={appShell}>
      {/* Install landing shown when ?install=1 */}
      {showInstall && <InstallModal onClose={() => setShowInstall(false)} />}

      <div style={appDisabled}>
        <header style={header}>
          <h1 style={title}>ShowStopper Calculators</h1>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button onClick={exportAllCsv}  style={exportBtn}>Export All (CSV)</button>
            <button onClick={exportAllPdf}  style={exportBtn}>Export All (PDF)</button>
            <button onClick={exportAllXlsx} style={exportBtn}>Export All (Excel)</button>
          </div>
        </header>

        <nav style={tabsBar}>
          {TABS.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              style={{ ...tabBtn, ...(tab === t.key ? tabBtnActive : {}) }}
            >
              {t.label}
            </button>
          ))}
        </nav>

        {/* Keep all calculators mounted so state persists; only active is visible */}
        <main style={{ maxWidth: 900, margin: "0 auto", padding: "0 16px 40px" }}>
          {TABS.map(({ key, Comp }) => (
            <section key={key} style={{ display: tab === key ? "block" : "none" }}>
              <Comp onRegister={(fn) => registerCollector(key, fn)} />
            </section>
          ))}
        </main>
      </div>
    </div>
  );
}

/* ------- styles ------- */
const appShell = {
  minHeight: "100vh",
  background: "#0b0b0d",
  color: "#fff",
  fontFamily: "system-ui, sans-serif"
};

const header = {
  position: "sticky",
  top: 0,
  zIndex: 10,
  padding: "14px 16px",
  borderBottom: "1px solid #222",
  background: "rgba(0,0,0,.6)",
  backdropFilter: "blur(6px)",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 12
};

const title = {
  margin: 0,
  fontSize: 22,
  background: "linear-gradient(90deg,#7a3cff,#ff2e81,#f3b33e)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent"
};

const exportBtn = {
  padding: "8px 12px",
  borderRadius: 12,
  border: "1px solid #333",
  background: "#7a3cff",
  color: "#fff",
  cursor: "pointer",
  fontWeight: 700
};

const tabsBar = {
  display: "flex",
  gap: 8,
  maxWidth: 900,
  margin: "16px auto",
  padding: "0 16px",
  flexWrap: "wrap"
};

const tabBtn = {
  border: "1px solid #333",
  background: "#141419",
  color: "#fff",
  padding: "8px 12px",
  borderRadius: 999,
  cursor: "pointer"
};

const tabBtnActive = {
  borderColor: "#7a3cff",
  boxShadow: "0 0 0 2px rgba(122,60,255,.25) inset"
};
