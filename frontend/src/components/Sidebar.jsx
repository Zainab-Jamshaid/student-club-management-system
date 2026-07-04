import { Link, useLocation } from "react-router-dom";

import { useState } from "react";

import {
  LayoutDashboard,
  Users,
  School,
  Star,
  Calendar,
  Menu
} from "lucide-react";

import "../styles/layout.css";

function Sidebar() {

  const location = useLocation();

  // ✅ ROLE
  const role = localStorage.getItem("role");

  // ✅ MOBILE SIDEBAR CLOSED BY DEFAULT
  const [open, setOpen] = useState(false);

  // ✅ LOGOUT
  const handleLogout = () => {

    localStorage.clear();

    window.location.href = "/";
  };

  return (

    <>

      {/* ✅ MOBILE MENU BUTTON */}
      <div
        className="menu-btn"
        onClick={() => setOpen(!open)}
      >

        <Menu size={22} />

      </div>

      {/* ✅ SIDEBAR */}
      <div
        className={`sidebar ${open ? "open" : "closed"}`}
      >

        {/* LOGO */}
        <h2 className="logo">
          ClubSys
        </h2>

        {/* DASHBOARD */}
        <Link
          to="/dashboard"
          className={
            location.pathname === "/dashboard"
              ? "active"
              : ""
          }
        >

          <LayoutDashboard size={18} />

          Dashboard

        </Link>

        {/* ✅ ONLY ADMIN CAN SEE */}
        {role === "ADMIN" && (

          <Link
            to="/students"
            className={
              location.pathname === "/students"
                ? "active"
                : ""
            }
          >

            <Users size={18} />

            Students

          </Link>

        )}

        {/* CLUBS */}
        <Link
          to="/clubs"
          className={
            location.pathname === "/clubs"
              ? "active"
              : ""
          }
        >

          <School size={18} />

          Clubs

        </Link>

        {/* MY CLUBS */}
        <Link
          to="/my-clubs"
          className={
            location.pathname === "/my-clubs"
              ? "active"
              : ""
          }
        >

          <Star size={18} />

          My Clubs

        </Link>

        {/* EVENTS */}
        <Link
          to="/events"
          className={
            location.pathname === "/events"
              ? "active"
              : ""
          }
        >

          <Calendar size={18} />

          Events

        </Link>

        {/* MY EVENTS */}
        <Link
          to="/my-events"
          className={
            location.pathname === "/my-events"
              ? "active"
              : ""
          }
        >

          <Calendar size={18} />

          My Events

        </Link>

        {/* LOGOUT BUTTON */}
        <button
          className="logout"
          onClick={handleLogout}
        >

          🚪 Logout

        </button>

      </div>

    </>

  );
}

export default Sidebar;