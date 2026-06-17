import { useState } from "react";

export default function Case({ selectedCase, suspects, clues,onFinish }) {
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState(null);
  const [analysis, setAnalysis] = useState("");

  if (!selectedCase) return <p>No case selected</p>;

  // 🧠 AI DETECTIVE
  const analyzeCase = async () => {
    const res = await fetch(
      `http://localhost:5000/ai/analyze/${selectedCase.id}`
    );

    const data = await res.json();
    setAnalysis(data.analysis);
  };

  // ⚖️ ACCUSE SUSPECT
  const handleSolve = async () => {
    const res = await fetch("http://localhost:5000/solve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        caseId: selectedCase.id,
        suspect: answer
      })
    });

    const data = await res.json();
    setResult(data);
  };

  return (
  <div style={{ padding: "20px" }}>


    <h2>🕵️ Case Investigation</h2>
    <div className="case-grid">

      {/* 👤 VICTIME */}
      <div className="card full">
        <h3>👤 Victim</h3>
        <p>{selectedCase.victim}</p>
      </div>

      {/* 📖 DESCRIPTION */}
      <div className="card full">
        <h3>📖 Case Story</h3>
        <p>{selectedCase.description}</p>
      </div>

      {/* 🔍 CLUES */}
      <div className="card">
        <h3>🔍 Clues</h3>
        {clues.length > 0 ? (
          clues.map(c => (
            <p key={c.id}>🔎 {c.name} — {c.description}</p>
          ))
        ) : (
          <p>No clues found</p>
        )}
      </div>

      {/* 👥 SUSPECTS */}
      <div className="card">
        <h3>👥 Suspects</h3>
        {suspects.length > 0 ? (
          suspects.map(s => (
            <p key={s.id}>🧍 {s.name} — {s.alibi}</p>
          ))
        ) : (
          <p>No suspects found</p>
        )}
      </div>

      {/* 🧠 AI */}
      <div className="card full">
        <h3>🧠 Detective AI</h3>

        <button onClick={analyzeCase}>
          Ask Detective AI
        </button>

        {analysis && (
          <div className="ai-box">
            {analysis}
          </div>
        )}
      </div>

      {/* ⚖️ ACCUSATION */}
      <div className="card full">
        <h3>🎯 Accuse Suspect</h3>

        <input
          placeholder="Enter suspect name..."
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />

        <button onClick={handleSolve} className="accuse-btn">
          ⚖️ Accuse
        </button>

        {result && (
          <h3 className={result.correct ? "success" : "error"}>
            {result.correct ? "🎉 Correct!" : "❌ Wrong suspect"}
          </h3>
        )}
        <button
          onClick={() => {
            console.log("Bouton cliqué", selectedCase.id);
            onFinish(selectedCase.id);
          }}
        >
          Niveau suivant
        </button>


      </div>
    </div>
  </div>
);
}