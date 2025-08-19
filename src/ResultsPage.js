// src/ResultsPage.js
import React, { useContext } from "react";
import { VoteContext } from "./VoteContext";

function ResultsPage() {
  const { votes } = useContext(VoteContext);

  const leadingCandidate = Object.keys(votes).reduce((a, b) =>
    votes[a] >= votes[b] ? a : b
  );

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Results Page</h2>
      {Object.entries(votes).map(([candidate, count]) => (
        <p key={candidate}>
          Candidate {candidate}: {count} votes
        </p>
      ))}
      <h3>Leading Candidate: {leadingCandidate}</h3>
    </div>
  );
}

export default ResultsPage;
