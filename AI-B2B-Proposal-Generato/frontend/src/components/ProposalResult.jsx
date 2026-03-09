import React from "react";

function ProposalResult({ result }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Generated Proposal</h2>
      <pre>{result}</pre>
    </div>
  );
}

export default ProposalResult;
