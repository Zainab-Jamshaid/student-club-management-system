import { useState } from "react";
import { registerUser } from "../services/authService";
import { useNavigate } from "react-router-dom";

import "../styles/register.css";

function Register() {

  const navigate = useNavigate();

  const [show, setShow] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false); // ✅ FIX 1: Separate state for confirm password

  const [form, setForm] = useState({
    name: "",
    fatherName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleRegister = async () => {

    // ✅ EMPTY VALIDATION
    if (
      !form.name ||
      !form.fatherName ||
      !form.email ||
      !form.password ||
      !form.confirmPassword
    ) {
      alert("All fields required ❌");
      return;
    }

    // ✅ FIX 2: Name must contain letters only
    const nameRegex = /^[a-zA-Z\s]+$/;
    if (!nameRegex.test(form.name)) {
      alert("Name must contain letters only ❌");
      return;
    }

    // ✅ NAME LENGTH
    if (form.name.length > 30) {
      alert("Name too long ❌");
      return;
    }

    // ✅ FIX 3: Father name must contain letters only
    if (!nameRegex.test(form.fatherName)) {
      alert("Father name must contain letters only ❌");
      return;
    }

    // ✅ FATHER NAME LENGTH
    if (form.fatherName.length > 30) {
      alert("Father name too long ❌");
      return;
    }

    // ✅ EMAIL VALIDATION
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      alert("Enter valid email ❌");
      return;
    }

    // ✅ EMAIL LENGTH
    if (form.email.length > 50) {
      alert("Email too long ❌");
      return;
    }

    // ✅ FIX 4: Password minimum length check
    if (form.password.length < 6) {
      alert("Password must be at least 6 characters ❌");
      return;
    }

    // ✅ PASSWORD LENGTH
    if (form.password.length > 20) {
      alert("Password too long ❌");
      return;
    }

    // ✅ PASSWORD MATCH
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match ❌");
      return;
    }

    try {

      const res = await registerUser(form);

      alert(res.data.message || "Account Created ✅");

      navigate("/login");

    } catch (err) {

      // ✅ FIX 5: Proper error logging
      console.error(JSON.stringify(err.response?.data) || err.message);

      alert(
        err.response?.data?.message ||
        "Registration Failed ❌"
      );
    }
  };

  return (

    <div className="auth-bg">

      <div className="auth-card">

        <h2 className="auth-title">
          Create Account
        </h2>

        {/* NAME */}
        <input
          className="auth-input"
          placeholder="Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        {/* FATHER NAME */}
        <input
          className="auth-input"
          placeholder="Father Name"
          value={form.fatherName}
          onChange={(e) =>
            setForm({ ...form, fatherName: e.target.value })
          }
        />

        {/* EMAIL */}
        <input
          className="auth-input"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        {/* PASSWORD */}
        <div className="password-group">

          <input
            type={show ? "text" : "password"}
            className="auth-input"
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <button
            type="button"
            className="show-btn"
            onClick={() => setShow(!show)}
          >
            {show ? "🙈" : "👁️"}
          </button>

        </div>

        {/* CONFIRM PASSWORD — ✅ FIX 1: show/hide added */}
        <div className="password-group">

          <input
            type={showConfirm ? "text" : "password"}
            className="auth-input"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={(e) =>
              setForm({ ...form, confirmPassword: e.target.value })
            }
          />

          <button
            type="button"
            className="show-btn"
            onClick={() => setShowConfirm(!showConfirm)}
          >
            {showConfirm ? "🙈" : "👁️"}
          </button>

        </div>

        {/* REGISTER BUTTON */}
        <button
          className="auth-btn"
          onClick={handleRegister}
        >
          Create Account 🚀
        </button>

        {/* LOGIN LINK */}
        <p className="auth-link">

          Already have an account?{" "}

          <span onClick={() => navigate("/login")}>
            Login
          </span>

        </p>

      </div>

    </div>
  );
}

export default Register;