// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { VoteProvider } from "./VoteContext";
import VotingPage from "./VotingPage";
import ResultsPage from "./ResultsPage";

function App() {
  return (
    <VoteProvider>
      <Router>
        <nav style={{ padding: "10px", background: "#f0f0f0" }}>
          <Link to="/" style={{ marginRight: "10px" }}>Voting</Link>
          <Link to="/results">Results</Link>
        </nav>
        <Routes>
          <Route path="/" element={<VotingPage />} />
          <Route path="/results" element={<ResultsPage />} />
        </Routes>
      </Router>
    </VoteProvider>
  );
}

export default App;
