import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "Raj" && password === "Raj123") {
      navigate("/dashboard");
    } else {
      alert("Invalid login! ");
    }
  };

  return (
    <div style={{
      height: "100vh", display: "flex", justifyContent: "center",
      alignItems: "center", background: "linear-gradient(to right, #007bff, #6f42c1)"
    }}>
      <form onSubmit={handleLogin} style={{
        background: "white", padding: "30px", borderRadius: "10px",
        boxShadow: "0 4px 8px rgba(0,0,0,0.2)", width: "300px"
      }}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "15px", borderRadius: "6px", border: "1px solid #ccc" }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "15px", borderRadius: "6px", border: "1px solid #ccc" }}
        />

        <button type="submit" style={{ width: "100%" }}>Login</button>
      </form>
    </div>
  );
}
