import { useState } from "react";
import { useNavigate } from "react-router-dom";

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
    setError("");
    navigate(`/hotels?city=${city}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`);
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-80px)] px-4">
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl max-w-xl w-full border border-gray-100 transform transition-all">
        <h1 className="text-3xl font-extrabold text-center mb-8 text-gray-800 tracking-tight">
          Find Your Perfect Stay
        </h1>

        <div className="space-y-6">
          {/* Destination Input */}
          <div className="flex flex-col gap-2 text-left">
            <label className="text-sm font-bold text-gray-700 ml-1">City / Destination</label>
            <input
              type="text"
              className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand focus:border-transparent outline-none transition-all placeholder:text-gray-400"
              placeholder="Where are you going?"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>

          {/* Dates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Check-in</label>
              <input
                type="date"
                className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand outline-none transition-all"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Check-out</label>
              <input
                type="date"
                className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand outline-none transition-all"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </div>
          </div>

          {/* Guests Input */}
          <div className="flex flex-col gap-2 text-left">
            <label className="text-sm font-bold text-gray-700 ml-1">Guests</label>
            <input
              type="number"
              min="1"
              className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand outline-none transition-all"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded-md">
              <p className="text-red-700 text-sm font-semibold text-center">{error}</p>
            </div>
          )}

          {/* Action Button */}
          <button 
            onClick={handleSearch}
            className="w-full bg-brand hover:bg-brand-hover text-white font-bold py-4 rounded-2xl shadow-lg shadow-brand/20 transform active:scale-[0.98] transition-all text-xl mt-2"
          >
            Search Hotels
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;