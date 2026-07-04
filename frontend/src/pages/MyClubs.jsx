import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  getMyClubs,
  leaveClub
} from "../services/membershipService";

import "../styles/layout.css";
import "../styles/MyClubs.css";

function MyClubs() {

  const [clubs, setClubs] = useState([]);

  // 🔍 LIVE SEARCH
  const [search, setSearch] = useState("");

  const studentId =
    localStorage.getItem("studentId");

  const images = [
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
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

  // 🔍 FILTER CLUBS
  const filteredClubs = search
    ? clubs.filter((club) =>
        club.clubName
          .toLowerCase()
          .includes(search)
      )
    : clubs;

  // 📥 FETCH CLUBS
  useEffect(() => {
    fetchClubs();
  }, []);

  const fetchClubs = async () => {

    try {

      const res =
        await getMyClubs(studentId);

      setClubs(res.data || []);

    } catch (err) {

      console.error(err);

      setClubs([]);

    }
  };

  // ❌ LEAVE CLUB
  const handleLeave = async (clubId) => {

    try {

      await leaveClub({
        studentId: Number(studentId),
        clubId
      });

      alert("Left club ✅");

      fetchClubs();

    } catch {

      alert("Error ❌");

    }
  };

  return (

    <div className="layout">

      <Sidebar />

      <div className="main">

        <Navbar />

        <div className="myclubs-content">

          <h2 className="myclubs-title">
            My Clubs
          </h2>

          {filteredClubs.length === 0 ? (

            <p className="empty">
              No clubs found ❌
            </p>

          ) : (

            <div className="myclubs-grid">

              {filteredClubs.map((club, index) => (

                <div
                  key={club.clubId}
                  className="myclub-card"
                >

                  <img
                    src={
                      images[
                        (club.clubId - 1) %
                        images.length
                      ]
                    }
                    alt="club"
                    className="myclub-img"
                  />

                  <h3>
                    {club.clubName}
                  </h3>

                  <button
                    onClick={() =>
                      handleLeave(club.clubId)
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

export default MyClubs;