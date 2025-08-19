// src/VotingPage.js
import React, { useContext } from "react";
import { VoteContext } from "./VoteContext";

function VotingPage() {
  const { votes, addVote } = useContext(VoteContext);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Voting Page</h2>
      {["A", "B", "C"].map((candidate) => (
        <div key={candidate} style={{ margin: "15px" }}>
          <h3>Candidate {candidate}</h3>
          <p>Votes: {votes[candidate]}</p>
          <button onClick={() => addVote(candidate)}>Vote</button>
        </div>
      ))}
    </div>
  );
  
}

export default VotingPage;
