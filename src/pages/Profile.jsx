import Navbar from "../components/Navbar";

export default function Profile() {
  return (
    <>
      <Navbar />
      <div className="container">
        <h2>User Profile</h2>
        <div className="card">
          <p><strong>Username:</strong> Rajvardhan Patil</p>
          <p><strong>Email:</strong> rajpatil@gmail.com</p>
          <p><strong>Goal:</strong> Lose Weight</p>
          <p><strong>Joined:</strong> July 2025</p>
        </div>
      </div>
    </>
  );
}
