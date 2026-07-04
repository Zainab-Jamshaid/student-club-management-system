import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import "../styles/layout.css";
import "../styles/events.css";

import { getEvents } from "../services/eventService";
import { joinEvent } from "../services/eventMembershipService";

function Events() {

  const [events, setEvents] = useState([]);

  // 🔍 LIVE SEARCH STATE
  const [search, setSearch] = useState("");

  const studentId = Number(localStorage.getItem("studentId"));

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
        e.name.toLowerCase().includes(search)
      )
    : events;

  const images = [
    "https://images.unsplash.com/photo-1511578314322-379afb476865",
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678",
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30"
  ];

  // 📥 FETCH EVENTS
  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {

    try {

      const res = await getEvents();

      setEvents(res.data || []);

    } catch (err) {

      console.error("Error fetching events:", err);

    }
  };

  // ✅ JOIN EVENT
  const handleJoin = async (eventId) => {

    try {

      await joinEvent({
        studentId,
        eventId
      });

      alert("Joined ✅");

    } catch (err) {

      alert("Already joined ❌");

    }
  };

  return (

    <div className="layout">

      <Sidebar />

      <div className="main">

        <Navbar />

        <div className="events-content">

          <h2 className="events-title">
            Events 🎉
          </h2>

          <div className="events-grid">

            {filteredEvents.map((e, index) => (

              <div
                key={e.id}
                className="event-card"
              >

                <img
                  src={
                    e.image ||
                    images[index % images.length]
                  }
                  alt={e.name}
                />

                <h3>{e.name}</h3>

                <p className="desc">
                  {e.description}
                </p>

                <p className="date">
                  {e.date}
                </p>

                <button
                  onClick={() => handleJoin(e.id)}
                >
                  Join
                </button>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Events;