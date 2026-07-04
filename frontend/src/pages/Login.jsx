import { useState } from "react";
import { loginUser } from "../services/authService";
import { useNavigate } from "react-router-dom";

import "../styles/login.css";

function Login() {

  const navigate = useNavigate();

  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleLogin = async () => {

    setError("");

    // ✅ EMPTY VALIDATION
    if (!form.email || !form.password) {
      setError("Fill all fields ❌");
      return;
    }

    // ✅ EMAIL VALIDATION
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setError("Enter valid email ❌");
      return;
    }

    // ✅ EMAIL LENGTH
    if (form.email.length > 50) {
      setError("Email too long ❌");
      return;
    }

    // ✅ PASSWORD MINIMUM LENGTH
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters ❌");
      return;
    }

    // ✅ PASSWORD MAX LENGTH
    if (form.password.length > 20) {
      setError("Password too long ❌");
      return;
    }

    try {

      const user = await loginUser(form);

      console.log(user);

      // ✅ LOCKED ACCOUNT CHECK
      if (user?.error && user.error.toLowerCase().includes("locked")) {
        setError("🔒 Your account has been locked due to multiple failed attempts. Please contact admin.");
        return;
      }

      // ✅ OTHER ERRORS FROM BACKEND (e.g. wrong password)
      if (user?.error) {
        setError(user.error);
        return;
      }

      // ✅ LOGIN CHECK
      if (!user || !user.id) {
        setError("Invalid Email or Password ❌");
        return;
      }

      // ✅ SAVE USER DATA
      localStorage.setItem("studentId", user.id);
      localStorage.setItem("name", user.name);
      localStorage.setItem("role", user.role);

      navigate("/dashboard");

    } catch (err) {

      console.error(JSON.stringify(err.response?.data) || err.message);

      if (err.response?.status === 401) {
        setError("Invalid Email or Password ❌");
      } else {
        setError("Server Error ❌");
      }
    }
  };

  return (

    <div className="login-background">

      <div className="login-card">

        <h3 className="login-title">
          Login
        </h3>

        {/* EMAIL */}
        <input
          className="login-input"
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
            className="login-input"
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <button
            className="show-btn"
            onClick={() => setShow(!show)}
            type="button"
          >
            {show ? "🙈" : "👁️"}
          </button>

        </div>

        {/* ✅ ERROR MESSAGE */}
        {error && (
          <div className="error-msg">
            {error}
          </div>
        )}

        {/* LOGIN BUTTON */}
        <button
          className="login-btn"
          onClick={handleLogin}
        >
          Login
        </button>

        {/* REGISTER LINK */}
        <p className="auth-link">

          Don't have an account?{" "}

          <span onClick={() => navigate("/register")}>
            Register
          </span>

        </p>

      </div>

    </div>
  );
}

export default Login;