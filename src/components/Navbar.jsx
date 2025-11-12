import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <nav>
      <h1 style={{ color: "white", fontSize: "20px" }}>Fitness Tracker</h1>
      <div>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/workouts">Workouts</Link>
        <Link to="/diet">Diet</Link>
        <Link to="/progress">Progress</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/settings">Settings</Link>
        <button 
          onClick={handleLogout} 
          style={{ marginLeft: "15px", background: "red", padding: "5px 10px" }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
