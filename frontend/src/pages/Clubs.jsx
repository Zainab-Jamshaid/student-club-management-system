import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import "../styles/layout.css";
import "../styles/clubs.css";

import {
  joinClub,
  getMyClubs
} from "../services/membershipService";

import {
  getAllClubs
} from "../services/clubService";

function Clubs() {

  const [clubs, setClubs] = useState([]);
  const [joined, setJoined] = useState([]);

  // 🔍 LIVE SEARCH
  const [search, setSearch] = useState("");

  const studentId = Number(
    localStorage.getItem("studentId")
  );

  // 🔍 LIVE SEARCH UPDATE
  useEffect(() => {

    const interval = setInterval(() => {

      setSearch(
        (localStorage.getItem("search") || "").toLowerCase()
      );

    }, 300);

    return () => clearInterval(interval);

  }, []);

  // 🔍 FILTER CLUBS
  const filteredClubs = search
    ? clubs.filter((c) =>
        c.name.toLowerCase().includes(search)
      )
    : clubs;

  // 📥 FETCH DATA
  useEffect(() => {

    // FETCH ALL CLUBS
    getAllClubs().then((res) => {
      setClubs(res.data || []);
    });

    // FETCH JOINED CLUBS
    if (studentId) {

      getMyClubs(studentId).then((res) => {

        const ids =
          res.data?.map((c) => c.clubId) || [];

        setJoined(ids);

      });
    }

  }, []);

  // ✅ JOIN CLUB
  const handleJoin = async (clubId) => {

    try {

      await joinClub({
        studentId,
        clubId
      });

      setJoined((prev) => [
        ...prev,
        clubId
      ]);

    } catch {

      alert("Already joined ❌");

    }
  };

  return (

    <div className="layout">

      <Sidebar />

      <div className="main">

        <Navbar />

        <div className="content">

          <h2>Clubs</h2>

          <div className="clubs-grid">

            {filteredClubs.map((c) => (

              <div
                className="club-card"
                key={c.id}
              >

                <div className="club-image">

                  <img
                    src={
                      c.img ||
                      "https://images.unsplash.com/photo-1519389950473-47ba0277781c"
                    }
                    alt={c.name}
                  />

                  <span className="badge">
                    {c.category || "Club"}
                  </span>

                </div>

                <div className="club-body">

                  <h3>{c.name}</h3>

                  <button
                    className="join-btn"
                    disabled={joined.includes(c.id)}
                    onClick={() =>
                      handleJoin(c.id)
                    }
                  >

                    {joined.includes(c.id)
                      ? "Joined"
                      : "Join"}

                  </button>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Clubs;