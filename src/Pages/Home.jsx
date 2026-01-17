import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../index.css"; 

const Home = () => {
  const navigate = useNavigate();

  const [city, setCity] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [error, setError] = useState("");

  const handleSearch = () => {
    if (!city || !checkIn || !checkOut) {
      setError("Please fill all fields.");
      return;
    }

    if (checkIn >= checkOut) {
      setError("Check-out date must be after check-in date.");
      return;
    }

    if (guests < 1) {
      setError("Guests must be at least 1.");
      return;
    }

    setError("");
    navigate(
      `/hotels?city=${city}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`
    );
  };

  return (
    <div className="home-card">
      <h1>Find Your Perfect Stay</h1>

      <div className="search-field">
        <label>City / Destination</label>
        <input
          type="text"
          placeholder="Enter city or destination"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
      </div>

      <div className="date-grid">
        <div className="search-field">
          <label>Check-in</label>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
          />
        </div>
        <div className="search-field">
          <label>Check-out</label>
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
          />
        </div>
      </div>

      <div className="search-field">
        <label>Guests</label>
        <input
          type="number"
          min="1"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
        />
      </div>

      {error && <p style={{ color: "red", marginBottom: "1rem" }}>{error}</p>}

      <button onClick={handleSearch}>Search Hotels</button>
    </div>
  );
};

export default Home;
