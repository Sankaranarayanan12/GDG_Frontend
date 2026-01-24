import { Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

import Navbar from "./Components/Common/Navbar";
import Home from "./Pages/Home";
import Hotels from "./Pages/Hotels";
import HotelDetails from "./Pages/HotelDetails";
import Login from "./Pages/Auth/Login";
import Signup from "./Pages/Auth/Signup";
import Profile from "./Pages/Profile";
import MyBookings from "./Pages/MyBookings";
import BookingConfirmation from "./Pages/BookingConfirmation";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check localStorage on mount to persist session
  useEffect(() => {
    const token = localStorage.getItem("token");
    const u = JSON.parse(localStorage.getItem("user"));
    if (token && u) {
      setIsLoggedIn(true);
      setUser(u);
    }
    setLoading(false);
  }, []);

  // Prevent flicker during initial auth check
  if (loading) return null;

  return (
    <div className="min-h-screen bg-gray-50/50">
      <Navbar isLoggedIn={isLoggedIn} user={user} setIsLoggedIn={setIsLoggedIn} />

      <main className="container mx-auto">
        <Routes>
          {/* Public/Auth Routes: Redirect to home if already logged in */}
          <Route
            path="/signup"
            element={isLoggedIn ? <Navigate to="/" /> : <Signup setIsLoggedIn={setIsLoggedIn} setUser={setUser} />}
          />
          <Route
            path="/login"
            element={isLoggedIn ? <Navigate to="/" /> : <Login setIsLoggedIn={setIsLoggedIn} setUser={setUser} />}
          />

          {/* Protected Routes: Redirect to login if not authenticated */}
          <Route 
            path="/" 
            element={isLoggedIn ? <Home /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/hotels" 
            element={isLoggedIn ? <Hotels /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/hotels/:id" 
            element={isLoggedIn ? <HotelDetails /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/profile" 
            element={isLoggedIn ? <Profile /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/my-bookings" 
            element={isLoggedIn ? <MyBookings /> : <Navigate to="/login" />} 
          />
          <Route
            path="/booking-confirmation"
            element={isLoggedIn ? <BookingConfirmation /> : <Navigate to="/login" />}
          />

          {/* Catch-all Fallback */}
          <Route 
            path="*" 
            element={<Navigate to={isLoggedIn ? "/" : "/login"} />} 
          />
        </Routes>
      </main>
    </div>
  );
};

export default App;