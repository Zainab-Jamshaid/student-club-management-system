import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import "../styles/layout.css";
import "../styles/dashboard.css";

import { getStudents } from "../services/studentService";
import { getAllClubs } from "../services/clubService";
import { getEvents } from "../services/eventService";

function Dashboard() {

  const [count, setCount] = useState(0);
  const [clubCount, setClubCount] = useState(0);
  const [eventCount, setEventCount] = useState(0);

  const [name, setName] = useState("");

  // ✅ ROLE
  const role = localStorage.getItem("role");

  const navigate = useNavigate();

  useEffect(() => {

    const load = async () => {

      try {

        // ✅ ONLY ADMIN GETS STUDENTS
        if (role === "ADMIN") {

          const students = await getStudents();

          setCount(students?.length || 0);

        }

        // CLUBS
        const clubs = await getAllClubs();

        setClubCount(clubs.data?.length || 0);

        // EVENTS
        const events = await getEvents();

        setEventCount(events.data?.length || 0);

      } catch (err) {

        console.error("Error loading dashboard:", err);

        setCount(0);
        setClubCount(0);
        setEventCount(0);

      }
    };

    setName(localStorage.getItem("name") || "User");

    load();

  }, []);

  return (

    <div className="layout">

      <Sidebar />

      <div className="main">

        <Navbar />

        <div className="content">

          <h2 className="dashboard-title">
            Welcome, {name} 👋
          </h2>

          <div className="cards">

            {/* ✅ ONLY ADMIN */}
            {role === "ADMIN" && (

              <div
                className="card"
                onClick={() => navigate("/students")}
              >

                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  alt="students"
                />

                <h4>Students</h4>

                <p>{count}</p>

              </div>

            )}

            {/* CLUBS */}
            <div
              className="card"
              onClick={() => navigate("/clubs")}
            >

              <img
                src="https://cdn-icons-png.flaticon.com/512/1946/1946436.png"
                alt="clubs"
              />

              <h4>Clubs</h4>

              <p>{clubCount}</p>

            </div>

            {/* EVENTS */}
            <div
              className="card"
              onClick={() => navigate("/events")}
            >

              <img
                src="https://cdn-icons-png.flaticon.com/512/747/747310.png"
                alt="events"
              />

              <h4>Events</h4>

              <p>{eventCount}</p>

            </div>

          </div>

          <div className="activity">

            <h3>Recent Activity</h3>

            <ul>
              <li>✅ New student registered</li>
              <li>🏫 Joined Coding Club</li>
              <li>📅 Event scheduled</li>
            </ul>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;