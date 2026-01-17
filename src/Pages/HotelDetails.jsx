import { useParams, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import hotels from "../Data/hotels"; 
import "../index.css"; 

// Mock reviews
const mockReviews = [
  { id: 1, user: "Alice", rating: 5, comment: "Amazing stay!" },
  { id: 2, user: "Bob", rating: 4, comment: "Very comfortable rooms." },
  { id: 3, user: "Charlie", rating: 3, comment: "Good location but noisy." }
];

const HotelDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);

  const checkIn = params.get("checkIn");
  const checkOut = params.get("checkOut");
  const guests = params.get("guests");

  const hotel = hotels.find(h => h.id === parseInt(id));
  if (!hotel) return <p className="hotel-details">Hotel not found!</p>;

  // Room types
  const roomTypes = hotel.rooms || [
    { type: "Standard", multiplier: 1 },
    { type: "Deluxe", multiplier: 1.5 },
    { type: "Suite", multiplier: 2 }
  ];

  const [selectedRoom, setSelectedRoom] = useState(roomTypes[0]);

  // Nights calculation
  const nights = checkIn && checkOut ? (new Date(checkOut) - new Date(checkIn)) / (1000*60*60*24) : 1;

  // Pricing based on room type
  const basePrice = hotel.price * nights * selectedRoom.multiplier;
  const taxes = Math.round(basePrice * 0.1);
  const total = basePrice + taxes;

const handleBooking = () => {
  const token = localStorage.getItem("token");
  if (!token) {
    alert("Please login to book a hotel");
    navigate("/login");
    return;
  }

  const user = JSON.parse(localStorage.getItem("user"));
  const storedBookings = JSON.parse(localStorage.getItem("bookings")) || [];

  const newBooking = {
    id: Date.now(),
    hotelId: hotel.id,
    name: hotel.name,
    city: hotel.city,
    price: hotel.price,
    rating: hotel.rating,
    image: hotel.image,
    checkIn,
    checkOut,
    guests,
    nights,
    roomType: selectedRoom.type,
    basePrice,
    taxes,
    total,
    userId: user.username
  };

  storedBookings.push(newBooking);
  localStorage.setItem("bookings", JSON.stringify(storedBookings));

  // Navigate to Booking Confirmation page
  navigate("/booking-confirmation", { state: { booking: newBooking } });
};


  // For image carousel
  const [currentImage, setCurrentImage] = useState(0);
  const images = hotel.images || [hotel.image]; // fallback to single image

  const nextImage = () => setCurrentImage((currentImage + 1) % images.length);
  const prevImage = () => setCurrentImage((currentImage - 1 + images.length) % images.length);

  return (
    <div className="hotels-container">
      <div className="hotel-card">
        {/* Image Carousel */}
        <div className="hotel-image-container" style={{ position: "relative" }}>
          <img src={images[currentImage]} alt={hotel.name} className="hotel-image" loading="lazy" />
          {images.length > 1 && (
            <>
              <button onClick={prevImage} className="carousel-btn left">&lt;</button>
              <button onClick={nextImage} className="carousel-btn right">&gt;</button>
            </>
          )}
        </div>

        <div className="hotel-card-content">
          <h2>{hotel.name}</h2>
          <p className="capitalize">{hotel.city}</p>

          {/* Amenities */}
          <div className="amenities">
            {hotel.amenities.map(a => (
              <span key={a} className="amenity">{a}</span>
            ))}
          </div>

          {/* Room Type Selection */}
          <div className="room-types" style={{ margin: "1rem 0" }}>
            <label><strong>Select Room Type:</strong></label>
            <select
              value={selectedRoom.type}
              onChange={e => setSelectedRoom(roomTypes.find(r => r.type === e.target.value))}
              style={{ marginLeft: "1rem", padding: "0.3rem" }}
            >
              {roomTypes.map(r => (
                <option key={r.type} value={r.type}>
                  {r.type} (₹{hotel.price * r.multiplier}/night)
                </option>
              ))}
            </select>
          </div>

          <div className="hotel-card-footer">
            <span>₹{hotel.price} / base night</span>
            <span>⭐ {hotel.rating}</span>
          </div>

          {/* Booking Info */}
          <div className="booking-info">
            <p><strong>Check-in:</strong> {checkIn}</p>
            <p><strong>Check-out:</strong> {checkOut}</p>
            <p><strong>Guests:</strong> {guests}</p>
            <p><strong>Nights:</strong> {nights}</p>
            <p><strong>Room Type:</strong> {selectedRoom.type}</p>
            <p><strong>Base Price:</strong> ₹{basePrice}</p>
            <p><strong>Taxes (10%):</strong> ₹{taxes}</p>
            <p><strong>Total:</strong> ₹{total}</p>
          </div>

          <button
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
            onClick={handleBooking}
          >
            Book Now
          </button>

          {/* Reviews */}
          <div className="reviews">
            <h3>Reviews</h3>
            {mockReviews.map(r => (
              <div key={r.id} className="review-card">
                <strong>{r.user}</strong> - ⭐ {r.rating}
                <p>{r.comment}</p>
              </div>
            ))}
          </div>

          {/* Map */}
          <div className="hotel-map">
            <h3>Location</h3>
            <iframe
              title="hotel-map"
              width="100%"
              height="250"
              frameBorder="0"
              scrolling="no"
              src={`https://maps.google.com/maps?q=${hotel.city}&output=embed`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelDetails;
