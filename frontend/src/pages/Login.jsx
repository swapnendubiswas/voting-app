import { useState } from "react";
import API from "../api/api";

function Login({ setIsLoggedIn }) {
  const [aadhar, setAadhar] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user"); // 👈 default user

  const handleLogin = async () => {
    try {
      const res = await API.post("/users/login", {
        aadharNumber: aadhar,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", role); // 👈 store role
      setIsLoggedIn(true);
    } catch (err) {
      alert("Invalid login");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Login</h2>

      <select value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="user">User Login</option>
        <option value="admin">Admin Login</option>
      </select>

      <br /><br />

      <input
        placeholder="Aadhar Number"
        value={aadhar}
        onChange={(e) => setAadhar(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
