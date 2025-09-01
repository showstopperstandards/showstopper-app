import React, { useEffect, useState } from "react";

export default function InstallModal({ onClose }) {
  const [deferred, setDeferred] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const before = (e) => {
      e.preventDefault();
      setDeferred(e);
      setReady(true);
    };
    window.addEventListener("beforeinstallprompt", before);
    // If the SW/manifest are already in place, Chrome may not fire immediately; still show instructions.
    setTimeout(() => setReady(true), 800);
    return () => window.removeEventListener("beforeinstallprompt", before);
  }, []);

  const install = async () => {
    if (deferred) {
      await deferred.prompt();
      setDeferred(null);
    }
  };

  return (
    <div style={overlay}>
      <div style={card}>
        <h2 style={{marginTop:0}}>Install ShowStopper Calculators</h2>
        <p>Get the app on your phone for quick access, offline support, and 1-tap exports.</p>

        {ready && (
          <button onClick={install} style={primaryBtn}>
            Install App
          </button>
        )}

        <div style={{marginTop:12, fontSize:13, opacity:.85}}>
          <strong>If you don’t see the install dialog:</strong>
          <div>• iPhone (Safari): Share → Add to Home Screen</div>
          <div>• Android (Chrome): Menu ⋮ → Install app</div>
          <div>• Desktop (Chrome/Edge): Address bar → Install icon</div>
        </div>

        <button onClick={onClose} style={ghostBtn}>Skip for now</button>
      </div>
    </div>
  );
}

const overlay = {
  position:"fixed", inset:0, background:"rgba(0,0,0,.7)",
  display:"grid", placeItems:"center", zIndex:9999
};
const card = {
  width:"min(560px,92vw)", background:"#121217", color:"#fff",
  border:"1px solid #2a2a30", borderRadius:16, padding:20, textAlign:"center"
};
const primaryBtn = {
  marginTop:8, padding:"10px 14px", borderRadius:12, border:"1px solid #333",
  background:"#ff2e81", color:"#fff", cursor:"pointer", fontWeight:700, width:"100%"
};
const ghostBtn = {
  marginTop:10, padding:"8px 12px", borderRadius:12, border:"1px solid #333",
  background:"transparent", color:"#fff", cursor:"pointer", width:"100%"
};
