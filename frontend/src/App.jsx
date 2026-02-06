import { useState } from "react";
import Login from "./pages/login";
import Candidates from "./pages/Candidates";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        backgroundColor: "#f5f6fa",
        paddingTop: "40px",
      }}
    >
      <div style={{ width: "360px" }}>
        {!isLoggedIn ? (
          <Login setIsLoggedIn={setIsLoggedIn} />
        ) : (
          <>
            {/* 🔓 LOGOUT */}
            <div style={{ textAlign: "right", marginBottom: "10px" }}>
              <button
                onClick={handleLogout}
                style={{
                  padding: "6px 12px",
                  backgroundColor: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                Logout
              </button>
            </div>

            <Candidates />
          </>
        )}
      </div>
    </div>
  );
}

export default App;
