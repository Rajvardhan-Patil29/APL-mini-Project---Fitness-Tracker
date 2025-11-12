import Navbar from "../components/Navbar";

export default function Progress() {
  return (
    <>
      <Navbar />
      <div className="container">
        <h2>Your Progress</h2>
        <div className="card">Weight: 70kg → 68kg</div>
        <div className="card">BMI: 23 → 21.5</div>
        <div className="card">Workout streak: 10 days</div>
      </div>
    </>
  );
}
