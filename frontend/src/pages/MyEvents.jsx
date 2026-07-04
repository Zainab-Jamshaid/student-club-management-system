import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import "../styles/layout.css";
import "../styles/myevents.css";

import {
  getMyEvents,
  leaveEvent
} from "../services/eventMembershipService";

function MyEvents() {

  const [events, setEvents] = useState([]);

  // 🔍 LIVE SEARCH
  const [search, setSearch] = useState("");

  const studentId =
    localStorage.getItem("studentId");

  const images = [
    "https://images.unsplash.com/photo-1511578314322-379afb476865",
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678",
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30"
  ];

  // 🔍 LIVE SEARCH UPDATE
  useEffect(() => {

    const interval = setInterval(() => {

      setSearch(
        (localStorage.getItem("search") || "").toLowerCase()
      );

    }, 300);

    return () => clearInterval(interval);

  }, []);

  // 🔍 FILTER EVENTS
  const filteredEvents = search
    ? events.filter((e) =>
        (e.name || e.eventName)
          .toLowerCase()
          .includes(search)
      )
    : events;

  // 📥 FETCH MY EVENTS
  useEffect(() => {
    fetchMyEvents();
  }, []);

  const fetchMyEvents = async () => {

    try {

      const res =
        await getMyEvents(studentId);

      setEvents(res.data || []);

    } catch (err) {

      console.error(err);

      setEvents([]);

    }
  };

  // ❌ LEAVE EVENT
  const handleLeave = async (eventId) => {

    try {

      await leaveEvent({
        studentId: Number(studentId),
        eventId
      });

      alert("Left event ❌");

      // ✅ REFRESH UI
      fetchMyEvents();

    } catch {

      alert("Error ❌");

    }
  };

  return (

    <div className="layout">

      <Sidebar />

      <div className="main">

        <Navbar />

        <div className="myevents-content">

          <h2 className="myevents-title">
            My Events 🎯
          </h2>

          {filteredEvents.length === 0 ? (

            <p className="empty">
              No events found ❌
            </p>

          ) : (

            <div className="myevents-grid">

              {filteredEvents.map((e, index) => (

                <div
                  key={e.eventId}
                  className="myevent-card"
                >

                  {/* IMAGE */}
                  <img
                    src={
                      images[
                        index % images.length
                      ]
                    }
                    alt="event"
                    className="myevent-img"
                  />

                  {/* DATA */}
                  <h3>
                    {e.name || e.eventName}
                  </h3>

                  <p className="date">
                    {e.date}
                  </p>

                  {/* ❌ LEAVE BUTTON */}
                  <button
                    onClick={() =>
                      handleLeave(e.eventId)
                    }
                    className="leave-btn"
                  >

                    Leave

                  </button>

                </div>

              ))}

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default MyEvents;