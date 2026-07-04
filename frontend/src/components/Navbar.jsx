import "@/styles/layout.css";
import { useEffect, useState } from "react";

function Navbar() {

  const [name, setName] = useState("");

  const [search, setSearch] = useState("");

  // ✅ ROLE
  const [role, setRole] = useState("");

  useEffect(() => {

    setName(
      localStorage.getItem("name") || ""
    );

    setSearch(
      localStorage.getItem("search") || ""
    );

    // ✅ GET ROLE
    setRole(
      localStorage.getItem("role") || "STUDENT"
    );

  }, []);

  const handleSearch = (e) => {

    const value = e.target.value;

    setSearch(value);

    localStorage.setItem("search", value);

  };

  return (

    <div className="navbar">

      {/* 🔍 SEARCH */}
      <div className="search-box">

        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={handleSearch}
        />

      </div>

      {/* 👤 PROFILE */}
      <div className="profile">

        <div className="avatar">

          {name
            ? name.charAt(0).toUpperCase()
            : "U"}

        </div>

        <div className="user-info">

          <p className="name">
            {name || "User"}
          </p>

          {/* ✅ DYNAMIC ROLE */}
          <span className="role">
            {role}
          </span>

        </div>

      </div>

    </div>
  );
}

export default Navbar;