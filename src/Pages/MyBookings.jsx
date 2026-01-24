import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    // Load bookings for current user
    const storedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    const userBookings = storedBookings.filter(b => b.userId === user?.username);
    setBookings(userBookings);
  }, [user]);

  const handleCancel = (id) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;

    const storedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    const updatedBookings = storedBookings.filter(b => b.id !== id);
    localStorage.setItem("bookings", JSON.stringify(updatedBookings));

    setBookings(updatedBookings.filter(b => b.userId === user.username));
  };

  if (!bookings.length) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
        <div className="text-6xl mb-4">🏨</div>
        <h2 className="text-2xl font-bold text-gray-800">No bookings yet!</h2>
        <p className="text-gray-500 mb-6">Explore our hotels to find your next stay.</p>
        <button 
          onClick={() => navigate("/hotels")}
          className="bg-brand text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:bg-brand-hover transition-all"
        >
          Explore Hotels
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-black text-gray-900 mb-8">My Bookings</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {bookings.map(b => (
          <div key={b.id} className="bg-white rounded-[2rem] overflow-hidden shadow-xl border border-gray-100 flex flex-col sm:flex-row">
            {/* Image Section */}
            <div className="sm:w-48 h-48 sm:h-auto relative">
              <img src={b.image} alt={b.name} className="w-full h-full object-cover" />
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-xs font-black text-yellow-700">
                ⭐ {b.rating}
              </div>
            </div>

            {/* Content Section */}
            <div className="p-6 flex-1 flex flex-col">
              <div className="mb-4">
                <h2 className="text-xl font-black text-gray-800 leading-tight">{b.name}</h2>
                <p className="text-gray-500 text-sm font-bold uppercase tracking-tight">📍 {b.city}</p>
              </div>

              <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm mb-4 border-t border-gray-50 pt-4">
                <div>
                  <p className="text-gray-400 font-bold text-[10px] uppercase">Check-in</p>
                  <p className="font-bold text-gray-700">{b.checkIn}</p>
                </div>
                <div>
                  <p className="text-gray-400 font-bold text-[10px] uppercase">Check-out</p>
                  <p className="font-bold text-gray-700">{b.checkOut}</p>
                </div>
                <div>
                  <p className="text-gray-400 font-bold text-[10px] uppercase">Stay</p>
                  <p className="font-bold text-gray-700">{b.nights} Nights</p>
                </div>
                <div>
                  <p className="text-gray-400 font-bold text-[10px] uppercase">Room</p>
                  <p className="font-bold text-gray-700">{b.roomType || "Standard"}</p>
                </div>
              </div>

              <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
                <div>
                  <p className="text-gray-400 font-bold text-[10px] uppercase leading-none">Total Paid</p>
                  <p className="text-xl font-black text-brand">₹{b.total}</p>
                </div>
                <button
                  onClick={() => handleCancel(b.id)}
                  className="bg-red-50 text-red-600 hover:bg-red-600 hover:text-white px-4 py-2 rounded-xl font-bold text-xs transition-all active:scale-95"
                >
                  Cancel Booking
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBookings;