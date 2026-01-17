import { useState, useEffect } from "react";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);

    const storedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    const userBookings = storedBookings.filter(
      (b) => b.userId === storedUser.username
    );
    setBookings(userBookings);
  }, []);

  if (!user)
    return (
      <p style={{ textAlign: "center", marginTop: "2rem" }}>
        No user data found!
      </p>
    );

  const totalSpent = bookings.reduce((sum, b) => sum + b.total, 0);

  return (
    <div className="hotels-container">
      <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>My Profile</h1>
      
      <div
        className="hotel-card"
        style={{
          maxWidth: "500px",
          margin: "0 auto",
          padding: "2rem",
          textAlign: "left",
          borderRadius: "1rem",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          backgroundColor: "#ffffff",
          transition: "transform 0.2s",
        }}
      >
        <h2 style={{ fontSize: "1.5rem", fontWeight: "bold", marginBottom: "1rem" }}>
          {user.name || user.username}
        </h2>

        <p style={{ marginBottom: "0.5rem" }}>
          <strong>Username:</strong> {user.username}
        </p>

        {user.email && (
          <p style={{ marginBottom: "0.5rem" }}>
            <strong>Email:</strong> {user.email}
          </p>
        )}

        <p style={{ marginBottom: "0.5rem" }}>
          <strong>Bookings Made:</strong> {bookings.length}
        </p>

        <p style={{ marginBottom: "0.5rem" }}>
          <strong>Total Spent:</strong> ₹{totalSpent}
        </p>
      </div>
    </div>
  );
};

export default Profile;
