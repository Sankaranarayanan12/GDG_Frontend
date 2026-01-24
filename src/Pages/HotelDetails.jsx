import { useParams, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import hotels from "../Data/hotels"; 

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
  
  // Room types fallback
  const roomTypes = hotel?.rooms || [
    { type: "Standard", multiplier: 1 },
    { type: "Deluxe", multiplier: 1.5 },
    { type: "Suite", multiplier: 2 }
  ];

  const [selectedRoom, setSelectedRoom] = useState(roomTypes[0]);
  const [currentImage, setCurrentImage] = useState(0);

  if (!hotel) return <p className="text-center mt-20 text-xl font-bold">Hotel not found!</p>;

  const images = hotel.images || [hotel.image];

  // Calculations
  const nights = checkIn && checkOut ? (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24) : 1;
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
    navigate("/booking-confirmation", { state: { booking: newBooking } });
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
        
        {/* Image Carousel */}
        <div className="relative h-[300px] md:h-[500px] group">
          <img 
            src={images[currentImage]} 
            alt={hotel.name} 
            className="w-full h-full object-cover transition-opacity duration-500" 
          />
          {images.length > 1 && (
            <>
              <button 
                onClick={() => setCurrentImage((currentImage - 1 + images.length) % images.length)}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full shadow-lg transition-all opacity-0 group-hover:opacity-100"
              >
                ←
              </button>
              <button 
                onClick={() => setCurrentImage((currentImage + 1) % images.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full shadow-lg transition-all opacity-0 group-hover:opacity-100"
              >
                →
              </button>
            </>
          )}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, i) => (
              <div key={i} className={`h-2 w-2 rounded-full ${i === currentImage ? 'bg-white w-4' : 'bg-white/50'} transition-all`} />
            ))}
          </div>
        </div>

        <div className="p-6 md:p-10">
          <div className="flex flex-col md:flex-row justify-between gap-6 mb-8">
            <div className="flex-1">
              <h1 className="text-4xl font-black text-gray-900 mb-2">{hotel.name}</h1>
              <p className="text-gray-500 text-lg font-medium flex items-center gap-2">
                📍 <span className="capitalize">{hotel.city}</span>
              </p>
              
              <div className="flex flex-wrap gap-2 mt-4">
                {hotel.amenities.map(a => (
                  <span key={a} className="bg-blue-50 text-brand px-3 py-1 rounded-full text-sm font-bold border border-blue-100">
                    {a}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-3xl border border-gray-200 w-full md:w-80 h-fit">
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-500 font-bold">Rating</span>
                <span className="text-yellow-600 font-black text-xl">⭐ {hotel.rating}</span>
              </div>
              
              <div className="space-y-3 text-sm text-gray-600 border-t border-gray-200 pt-4">
                <div className="flex justify-between"><span>Base Night</span><span>₹{hotel.price}</span></div>
                <div className="flex justify-between font-bold text-gray-900"><span>Room Total</span><span>₹{basePrice}</span></div>
                <div className="flex justify-between"><span>GST (10%)</span><span>₹{taxes}</span></div>
                <div className="flex justify-between text-2xl font-black text-brand pt-2 border-t border-gray-100">
                  <span>Total</span><span>₹{total}</span>
                </div>
              </div>

              <button 
                onClick={handleBooking}
                className="w-full bg-brand hover:bg-brand-hover text-white font-bold py-4 rounded-2xl shadow-lg mt-6 transition-all active:scale-[0.98]"
              >
                Book Now
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Details & Room Selection */}
            <div className="space-y-8">
              <section>
                <h3 className="text-2xl font-bold mb-4">Select Room Type</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {roomTypes.map(r => (
                    <button
                      key={r.type}
                      onClick={() => setSelectedRoom(r)}
                      className={`p-4 rounded-2xl border-2 text-left transition-all ${
                        selectedRoom.type === r.type 
                        ? 'border-brand bg-blue-50 ring-2 ring-brand/20' 
                        : 'border-gray-100 bg-white hover:border-gray-300'
                      }`}
                    >
                      <p className="font-bold text-gray-900">{r.type}</p>
                      <p className="text-sm text-gray-500">₹{hotel.price * r.multiplier}/nt</p>
                    </button>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-2xl font-bold mb-4">Location</h3>
                <div className="rounded-3xl overflow-hidden border-4 border-gray-50 shadow-inner">
                  <iframe
                    title="hotel-map"
                    width="100%"
                    height="250"
                    frameBorder="0"
                    src={`https://maps.google.com/maps?q=${hotel.name},${hotel.city}&output=embed`}
                  />
                </div>
              </section>
            </div>

            {/* Reviews */}
            <section>
              <h3 className="text-2xl font-bold mb-4">Guest Reviews</h3>
              <div className="space-y-4">
                {mockReviews.map(r => (
                  <div key={r.id} className="p-5 bg-gray-50 rounded-2xl border border-gray-100">
                    <div className="flex justify-between mb-2">
                      <span className="font-bold text-gray-800">{r.user}</span>
                      <span className="text-yellow-600 font-bold">⭐ {r.rating}</span>
                    </div>
                    <p className="text-gray-600 italic">"{r.comment}"</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelDetails;