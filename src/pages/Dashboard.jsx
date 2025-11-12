import Navbar from "../components/Navbar";

export default function Dashboard() {
  return (
    <>
      <Navbar />
      <div className="container">
        <h2>Welcome to Your Dashboard</h2>
        <div className="card">Track your daily workouts</div>
        <div className="card">Monitor your diet plan</div>
        <div className="card">Check your progress stats</div>
      </div>
    </>
  );
}
