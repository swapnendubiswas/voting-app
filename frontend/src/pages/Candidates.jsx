import { useEffect, useState } from "react";
import API from "../api/api";

function Candidates() {
  const [candidates, setCandidates] = useState([]);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const candRes = await API.get("/candidates");
        setCandidates(candRes.data);

        const profileRes = await API.get("/users/profile");
        setRole(profileRes.data.role);
      } catch (err) {
        alert("Authentication error. Please login again.");
        localStorage.removeItem("token");
        window.location.reload();
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const vote = async (id) => {
    try {
      await API.post(`/candidates/vote/${id}`);
      alert("✅ Vote submitted successfully");
      window.location.reload();
    } catch (err) {
      alert(err.response?.data?.message || "Voting failed");
    }
  };

  if (loading) {
    return <h3 style={{ textAlign: "center" }}>Loading...</h3>;
  }

  // 🏆 Winner = first candidate (backend already sorted by voteCount)
  const winnerId = showResult && candidates.length > 0 ? candidates[0]._id : null;

  return (
    <div style={{ textAlign: "center" }}>
      <h2 style={{ marginBottom: "10px" }}>
        {showResult ? "🗳️ Election Result" : "Candidate List"}
      </h2>

      <button
        onClick={() => setShowResult(!showResult)}
        style={{
          marginBottom: "20px",
          padding: "8px 14px",
          borderRadius: "6px",
          border: "none",
          backgroundColor: "#007bff",
          color: "white",
          cursor: "pointer",
        }}
      >
        {showResult ? "Back to Voting" : "View Result"}
      </button>

      {candidates.map((c) => {
        const isWinner = showResult && c._id === winnerId;

        return (
          <div
            key={c._id}
            style={{
              border: isWinner ? "2px solid green" : "1px solid #ccc",
              margin: "12px auto",
              padding: "15px",
              width: "280px",
              borderRadius: "8px",
              backgroundColor: isWinner ? "#e6ffe6" : "#ffffff",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            }}
          >
            {/* 🏆 WINNER BADGE */}
            {isWinner && (
              <div style={{ color: "green", fontWeight: "bold" }}>
                🏆 Winner
              </div>
            )}

            <h3>{c.name}</h3>
            <p>Party: {c.party}</p>
            <p>Age: {c.age}</p>
            <p>
              <b>Votes: {c.voteCount}</b>
            </p>

            {/* 🗳️ VOTE BUTTON (ONLY USER & VOTING MODE) */}
            {!showResult && role === "user" && (
              <button
                onClick={() => vote(c._id)}
                style={{
                  marginTop: "8px",
                  padding: "6px 12px",
                  borderRadius: "5px",
                  border: "none",
                  backgroundColor: "#28a745",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                Vote
              </button>
            )}

            {/* 🚫 ADMIN MESSAGE */}
            {!showResult && role === "admin" && (
              <p style={{ color: "red", marginTop: "8px" }}>
                Admin cannot vote
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default Candidates;
