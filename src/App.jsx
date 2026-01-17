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

  // Check localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    const u = JSON.parse(localStorage.getItem("user"));
    setIsLoggedIn(!!token);
    setUser(u);
  }, []);

  return (
    <>
      <Navbar isLoggedIn={isLoggedIn} user={user} setIsLoggedIn={setIsLoggedIn} />

      {/* Add a key to force remount on login/logout */}
      <Routes key={isLoggedIn ? "loggedin" : "loggedout"}>
        {/* Public routes */}
        <Route
          path="/login"
          element={isLoggedIn ? <Navigate to="/" /> : <Login setIsLoggedIn={setIsLoggedIn} setUser={setUser} />}
        />
        <Route
          path="/signup"
          element={isLoggedIn ? <Navigate to="/" /> : <Signup setIsLoggedIn={setIsLoggedIn} setUser={setUser} />}
        />

        {/* Protected routes */}
        <Route path="/" element={isLoggedIn ? <Home /> : <Navigate to="/login" />} />
        <Route path="/hotels" element={isLoggedIn ? <Hotels /> : <Navigate to="/login" />} />
        <Route path="/hotels/:id" element={isLoggedIn ? <HotelDetails /> : <Navigate to="/login" />} />
        <Route path="/profile" element={isLoggedIn ? <Profile /> : <Navigate to="/login" />} />
        <Route path="/my-bookings" element={isLoggedIn ? <MyBookings /> : <Navigate to="/login" />} />
<Route path="/booking-confirmation" element={<BookingConfirmation />} />
        {/* Fallback */}
        <Route path="*" element={<Navigate to={isLoggedIn ? "/" : "/login"} />} />
      </Routes>
    </>
  );
};

export default App;
