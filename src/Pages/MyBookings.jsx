import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    // Load bookings for current user
    const storedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    const userBookings = storedBookings.filter(b => b.userId === user.username);
    setBookings(userBookings);
  }, [user]);

  const handleCancel = (id) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;

    const storedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    const updatedBookings = storedBookings.filter(b => b.id !== id);
    localStorage.setItem("bookings", JSON.stringify(updatedBookings));

    setBookings(updatedBookings.filter(b => b.userId === user.username));
  };

  if (!bookings.length)
    return <p style={{ textAlign: "center", marginTop: "2rem" }}>You have no bookings yet!</p>;

  return (
    <div className="hotels-container">
      <h1>My Bookings</h1>
      <div className="hotels-grid">
        {bookings.map(b => (
          <div key={b.id} className="hotel-card">
            <img src={b.image} alt={b.name} />
            <div className="hotel-card-content">
              <h2>{b.name}</h2>
              <p className="capitalize">{b.city}</p>

              <div className="hotel-card-footer">
                <span>⭐ {b.rating}</span>
              </div>

              <div className="booking-info">
                <p><strong>Check-in:</strong> {b.checkIn}</p>
                <p><strong>Check-out:</strong> {b.checkOut}</p>
                <p><strong>Guests:</strong> {b.guests}</p>
                <p><strong>Rooms:</strong> {b.rooms}</p>
                <p><strong>Nights:</strong> {b.nights}</p>
                <p><strong>Base Price:</strong> ₹{b.basePrice}</p>
                <p><strong>Taxes (10%):</strong> ₹{b.taxes}</p>
                <p><strong>Total:</strong> ₹{b.total}</p>
              </div>

              <button
                onClick={() => handleCancel(b.id)}
                style={{
                  marginTop: "1rem",
                  width: "100%",
                  padding: "0.5rem",
                  backgroundColor: "#dc2626",
                  color: "white",
                  border: "none",
                  borderRadius: "0.5rem",
                  cursor: "pointer",
                  fontWeight: "bold"
                }}
              >
                Cancel Booking
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBookings;
