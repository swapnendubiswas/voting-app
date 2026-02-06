import { useEffect, useState } from "react";
import API from "../api/api";

function Result() {
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    API.get("/candidates")
      .then(res => setCandidates(res.data))
      .catch(() => alert("Error loading result"));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>🗳️ Voting Result</h2>

      {candidates.map(c => (
        <div
          key={c._id}
          style={{
            border: "1px solid black",
            padding: "10px",
            margin: "10px",
            width: "250px"
          }}
        >
          <h3>{c.name}</h3>
          <p>Party: {c.party}</p>
          <p><b>Votes: {c.voteCount}</b></p>
        </div>
      ))}
    </div>
  );
}

export default Result;
