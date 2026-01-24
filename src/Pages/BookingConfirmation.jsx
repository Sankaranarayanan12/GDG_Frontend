import { useLocation, useNavigate } from "react-router-dom";

const BookingConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Check if booking data is passed via state
  const booking = location.state?.booking;

  if (!booking) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
        <h2 className="text-2xl font-bold text-gray-800">No booking found!</h2>
        <button
          onClick={() => navigate("/hotels")}
          className="mt-6 px-6 py-3 bg-brand text-white font-bold rounded-xl hover:bg-brand-hover transition-all active:scale-95 shadow-lg shadow-brand/20"
        >
          Browse Hotels
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6 my-12">
      <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-gray-100 text-center">
        {/* Success Icon */}
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-6 animate-bounce">
          ✓
        </div>

        <h1 className="text-4xl font-black mb-2 text-gray-900 tracking-tight">
          Booking Confirmed! 🎉
        </h1>
        <p className="text-gray-500 mb-8 text-lg">Your stay at <span className="text-brand font-bold">{booking.name}</span> is all set.</p>

        <div className="relative group mb-8">
          <img
            src={booking.image}
            alt={booking.name}
            className="w-full h-64 object-cover rounded-3xl shadow-md"
          />
        </div>

        <div className="bg-gray-50 rounded-3xl p-6 text-left space-y-4 mb-8 border border-gray-100">
          <div className="flex justify-between items-center border-b border-gray-200 pb-2">
            <span className="text-gray-500 font-medium">Guest Name</span>
            <span className="font-bold text-gray-800 capitalize">{booking.userId}</span>
          </div>
          <div className="flex justify-between items-center border-b border-gray-200 pb-2">
            <span className="text-gray-500 font-medium">Room Type</span>
            <span className="font-bold text-gray-800">{booking.roomType}</span>
          </div>
          <div className="grid grid-cols-2 gap-4 border-b border-gray-200 pb-2">
            <div className="flex flex-col">
              <span className="text-gray-500 text-sm font-medium">Check-in</span>
              <span className="font-bold text-gray-800">{booking.checkIn}</span>
            </div>
            <div className="flex flex-col text-right">
              <span className="text-gray-500 text-sm font-medium">Check-out</span>
              <span className="font-bold text-gray-800">{booking.checkOut}</span>
            </div>
          </div>
          <div className="flex justify-between items-center pt-2">
            <span className="text-lg font-bold text-gray-900">Total Paid</span>
            <span className="text-2xl font-black text-brand">₹{booking.total}</span>
          </div>
        </div>

        <button
          onClick={() => navigate("/my-bookings")}
          className="w-full bg-brand hover:bg-brand-hover text-white font-bold py-4 rounded-2xl shadow-xl shadow-brand/20 transition-all active:scale-[0.98] text-lg"
        >
          Go to My Bookings
        </button>
      </div>
    </div>
  );
};

export default BookingConfirmation;