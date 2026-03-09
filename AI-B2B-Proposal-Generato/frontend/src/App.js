import React, { useState } from "react";
import ProposalForm from "./components/ProposalForm";
import ProposalResult from "./components/ProposalResult";
import "./App.css";

function App() {
  const [result, setResult] = useState("");

  return (
    <div className="container">
      <h1>AI B2B Proposal Generator</h1>
      <ProposalForm setResult={setResult} />
      <ProposalResult result={result} />
    </div>
  );
}

export default App;
