import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <nav className="navbar">
        <button className="nav-btn" onClick={() => navigate("/")}>HOME</button>
        <button className="nav-btn" onClick={() => navigate("/inquire")}>INQUIRE</button>
        <button className="nav-btn" onClick={() => navigate("/help")}>HELP</button>
      </nav>

      <section className="section">
        <h1>This is CJ!</h1>
        <p>READY TO HELP, SERVE AND ACCOMODATE.</p>
        <button onClick={() => alert("Welcome!")}>ENTER</button>
      </section>
    </div>
  );
}