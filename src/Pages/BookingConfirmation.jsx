import { useLocation, useNavigate } from "react-router-dom";
import "../index.css";

const BookingConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Check if booking data is passed via state
  const booking = location.state?.booking;

  if (!booking) {
    return (
      <div className="hotels-container" style={{ textAlign: "center", marginTop: "2rem" }}>
        <h2>No booking found!</h2>
        <button
          onClick={() => navigate("/hotels")}
          style={{ padding: "0.5rem 1rem", marginTop: "1rem", cursor: "pointer" }}
        >
          Browse Hotels
        </button>
      </div>
    );
  }

  return (
    <div className="hotels-container">
      <h1>Booking Confirmed! 🎉</h1>
      <div className="hotel-card" style={{ padding: "1.5rem", textAlign: "left" }}>
        <h2>{booking.name}</h2>
        <img
          src={booking.image}
          alt={booking.name}
          style={{ width: "100%", borderRadius: "0.5rem", marginBottom: "1rem" }}
        />

        <p><strong>Guest Name:</strong> {booking.userId}</p>
        <p><strong>Room Type:</strong> {booking.roomType}</p>
        <p><strong>Check-in:</strong> {booking.checkIn}</p>
        <p><strong>Check-out:</strong> {booking.checkOut}</p>
        <p><strong>Nights:</strong> {booking.nights}</p>
        <p><strong>Total Paid:</strong> ₹{booking.total}</p>

        <button
          onClick={() => navigate("/my-bookings")}
          style={{
            marginTop: "1rem",
            width: "100%",
            padding: "0.5rem",
            backgroundColor: "#1e40af",
            color: "white",
            border: "none",
            borderRadius: "0.5rem",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Go to My Bookings
        </button>
      </div>
    </div>
  );
};

export default BookingConfirmation;
