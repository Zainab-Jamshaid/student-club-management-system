import { useNavigate } from "react-router-dom";
import "../styles/home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">

      {/* NAVBAR */}
      <header className="navbar">
        <h2 className="logo">ClubSys</h2>

        <div className="nav-buttons">
          <button onClick={() => navigate("/login")} className="login-btn">
            Login
          </button>

        
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="left">
          <h1>
            Smart <span>Club</span><br />
            Management System
          </h1>

          <p>
            Manage students, clubs, and events in a smarter and faster way.
          </p>

          <div className="hero-buttons">
            <button onClick={() => navigate("/register")} className="main-btn">
              Get Started 🚀
            </button>

            <button onClick={() => navigate("/login")} className="demo-btn">
              Explore
            </button>
          </div>
        </div>

        <div className="right">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png"
            alt="student"
          />
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <h2>Why Choose ClubSys?</h2>

        <div className="feature-cards">
          <div className="card">
            <h3>🎓 Student Management</h3>
            <p>Store and manage all student records efficiently.</p>
          </div>

          <div className="card">
            <h3>🏫 Club Handling</h3>
            <p>Create, update and organize clubs easily.</p>
          </div>

          <div className="card">
            <h3>📅 Event Tracking</h3>
            <p>Plan, track and manage events seamlessly.</p>
          </div>
        </div>
      </section>

      {/* 🔥 SIMPLE STATS (clean version) */}
      <section className="stats">
        <div>
          <h2>500+</h2>
          <p>Students</p>
        </div>
        <div>
          <h2>30+</h2>
          <p>Clubs</p>
        </div>
        <div>
          <h2>120+</h2>
          <p>Events</p>
        </div>
      </section>
      <section className="showcase">

  <div className="showcase-left">
    <h2>Manage Everything in One Place</h2>
    <p>
      Easily control student records, manage clubs, and organize events
      with a simple and intuitive dashboard.
    </p>

    <ul>
      <li>✔ Easy Student Registration</li>
      <li>✔ Club Creation & Management</li>
      <li>✔ Event Scheduling System</li>
    </ul>

    <button onClick={() => navigate("/register")}>
      Try It Now
    </button>
  </div>

  <div className="showcase-right">
    <img
      src="https://cdn-icons-png.flaticon.com/512/1055/1055687.png"
      alt="dashboard preview"
    />
  </div>

</section>

    <section className="cta">
  <div className="cta-box">
    <h2>Start Managing Your Clubs Today</h2>

    <p>Join now and simplify your student and club management.</p>

    <button onClick={() => navigate("/register")}>
      Create Account 🚀
    </button>
  </div>
</section>
      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 ClubSys. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default Home;