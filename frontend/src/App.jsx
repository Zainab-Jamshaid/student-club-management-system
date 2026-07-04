import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles/layout.css";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import MyEvents from "./pages/MyEvents";
import Students from "./pages/Students";
import Clubs from "./pages/Clubs";
import ClubDetails from "./pages/ClubDetails";
import MyClubs from "./pages/MyClubs"; // ✅ ADD


import ProtectedRoute from "./utils/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* 🌐 LANDING */}
        <Route path="/" element={<Home />} />

        {/* 🔐 AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 🔒 PROTECTED */}
        <Route path="/dashboard" element={
          <ProtectedRoute><Dashboard /></ProtectedRoute>
        } />

        <Route path="/students" element={
          <ProtectedRoute><Students /></ProtectedRoute>
        } />

        <Route path="/clubs" element={
          <ProtectedRoute><Clubs /></ProtectedRoute>
        } />

        <Route path="/clubs/:id" element={
          <ProtectedRoute><ClubDetails /></ProtectedRoute>
        } />

        <Route path="/events" element={
          <ProtectedRoute><Events /></ProtectedRoute>
        } />

        <Route path="/my-events" element={
          <ProtectedRoute><MyEvents /></ProtectedRoute>
        } />

        {/* ✅ 🔥 NEW ROUTE */}
        <Route path="/my-clubs" element={
          <ProtectedRoute><MyClubs /></ProtectedRoute>
        } />

      </Routes>
    </BrowserRouter>
  );
}

export default App;