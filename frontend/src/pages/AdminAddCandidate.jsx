import { useState } from "react";
import API from "../api/api";

function AdminAddCandidate() {
  const [name, setName] = useState("");
  const [party, setParty] = useState("");
  const [age, setAge] = useState("");

  const addCandidate = async () => {
    try {
      await API.post("/candidates", { name, party, age });
      alert("Candidate added");
      window.location.reload();
    } catch (err) {
      alert("Only admin can add candidate");
    }
  };

  return (
    <div>
      <h3>Add Candidate (Admin)</h3>
      <input placeholder="Name" onChange={e => setName(e.target.value)} /><br />
      <input placeholder="Party" onChange={e => setParty(e.target.value)} /><br />
      <input placeholder="Age" onChange={e => setAge(e.target.value)} /><br />
      <button onClick={addCandidate}>Add</button>
    </div>
  );
}

export default AdminAddCandidate;
