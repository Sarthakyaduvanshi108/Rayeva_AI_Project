import React, { useState } from "react";
import axios from "axios";

function ProposalForm({ setResult }) {
  const [budget, setBudget] = useState("");
  const [requirements, setRequirements] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/generate-proposal", {
        budget,
        requirements,
      });
      setResult(res.data.proposal);
    } catch (error) {
      console.error("Error:", error.response?.data || error.message);
      alert("Backend error: " + (error.response?.data?.error || error.message));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Budget"
        value={budget}
        onChange={(e) => setBudget(e.target.value)}
      />
      <input
        type="text"
        placeholder="Requirements"
        value={requirements}
        onChange={(e) => setRequirements(e.target.value)}
      />
      <button type="submit">Generate Proposal</button>
    </form>
  );
}

export default ProposalForm;
