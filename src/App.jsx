import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [capital, setCapital] = useState(
    localStorage.getItem("capital") || "0.01"
  );
  const [risk, setRisk] = useState(localStorage.getItem("risk") || "10");
  const [stopLoss, setStopLoss] = useState(
    localStorage.getItem("stopLoss") || "1.5"
  );
  const [positionSize, setPositionSize] = useState(null);

  useEffect(() => {
    localStorage.setItem("capital", capital);
  }, [capital]);

  useEffect(() => {
    localStorage.setItem("risk", risk);
  }, [risk]);

  useEffect(() => {
    localStorage.setItem("stopLoss", stopLoss);
  }, [stopLoss]);

  useEffect(() => {
    const cap = parseFloat(capital);
    const r = parseFloat(risk) / 100;
    const sl = parseFloat(stopLoss) / 100;

    if (!cap || !r || !sl) {
      setPositionSize(null);
      return;
    }

    const posSize = (cap * r) / sl;
    setPositionSize(posSize);
  }, [capital, risk, stopLoss]);

  return (
    <div className="app">
      <div className="calculator">
        <h1>BTC Positsiooni Kalkulaator</h1>

        <div className="input-group">
          <label>Kapital (BTC)</label>
          <input
            type="number"
            placeholder="Palju BTC on"
            value={capital}
            onChange={(e) => setCapital(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Risk %</label>
          <input
            type="number"
            placeholder="Protsent kapitalist, mida riskid (nt 10)"
            value={risk}
            onChange={(e) => setRisk(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Stop-loss %</label>
          <input
            type="number"
            placeholder="Kaugel stop on % (nt 1.5)"
            value={stopLoss}
            onChange={(e) => setStopLoss(e.target.value)}
          />
        </div>

        {positionSize !== null && (
          <div className="result">
            <p>
              Positsiooni suurus: <span>{positionSize.toFixed(6)} BTC</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
