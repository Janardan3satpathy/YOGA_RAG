import React, { useState } from 'react';
import './App.css';

function App() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!query) return;
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    setLoading(false);
  };

  return (
    <div className="container">
      <h1>🧘 Yoga Assistant</h1>
      <textarea 
        placeholder="Ask anything about yoga (e.g., 'Benefits of Cobra' or 'Yoga for pregnancy')"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={handleAsk} disabled={loading}>
        {loading ? "Thinking..." : "Get Answer"}
      </button>

      {result && (
        <div className={`response-box ${result.isUnsafe ? 'unsafe' : 'safe'}`}>
          {result.isUnsafe && <div className="warning-banner">⚠️ SAFETY ALERT: Medical Condition Detected</div>}
          
          <div className="answer-text">
            <h3>Answer:</h3>
            <p>{result.answer}</p>
          </div>

          <div className="sources-section">
            <h4>Sources used:</h4>
            <ul>
              {result.sources.map((s, i) => <li key={i}>{s}</li>)}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;