import { useState } from "react";
import Navbar from "../components/Navbar";

export default function Settings() {
  const [dark, setDark] = useState(false);

  const toggleTheme = () => {
    setDark(!dark);
    document.body.style.background = dark ? "#f4f6f9" : "#222";
    document.body.style.color = dark ? "#333" : "white";
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <h2>Settings</h2>
        <div className="card">
          <button onClick={toggleTheme}>
            Switch to {dark ? "Light" : "Dark"} Mode
          </button>
        </div>
      </div>
    </>
  );
}
