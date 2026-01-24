import { useState, useEffect } from "react";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);

    if (storedUser) {
      const storedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
      const userBookings = storedBookings.filter(
        (b) => b.userId === storedUser.username
      );
      setBookings(userBookings);
    }
  }, []);

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <p className="text-xl font-bold text-gray-500">No user data found!</p>
      </div>
    );
  }

  const totalSpent = bookings.reduce((sum, b) => sum + b.total, 0);

  return (
    <div className="max-w-4xl mx-auto p-6 my-10">
      <h1 className="text-4xl font-black text-gray-900 mb-10 text-center tracking-tight">My Profile</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="md:col-span-1 bg-white p-8 rounded-[2.5rem] shadow-2xl border border-gray-100 flex flex-col items-center text-center">
          <div className="w-24 h-24 bg-brand text-white rounded-full flex items-center justify-center text-4xl font-black mb-4 shadow-lg shadow-brand/30">
            {user.username.charAt(0).toUpperCase()}
          </div>
          <h2 className="text-2xl font-black text-gray-800 mb-1">
            {user.name || user.username}
          </h2>
          <p className="text-gray-400 font-medium text-sm mb-6 lowercase">@{user.username}</p>
          
          <div className="w-full pt-6 border-t border-gray-50 space-y-3">
             <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400 font-bold uppercase text-[10px]">Role</span>
                <span className="bg-blue-50 text-brand px-3 py-1 rounded-lg font-bold">Traveler</span>
             </div>
             {user.email && (
               <div className="text-left">
                  <span className="text-gray-400 font-bold uppercase text-[10px]">Email</span>
                  <p className="text-gray-700 font-medium truncate">{user.email}</p>
               </div>
             )}
          </div>
        </div>

        {/* Stats & Summary */}
        <div className="md:col-span-2 space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-gray-100">
              <p className="text-gray-400 font-bold uppercase text-xs mb-2">Total Bookings</p>
              <h3 className="text-4xl font-black text-gray-900">{bookings.length}</h3>
              <div className="mt-4 h-1 w-12 bg-brand rounded-full"></div>
            </div>
            
            <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-gray-100">
              <p className="text-gray-400 font-bold uppercase text-xs mb-2">Total Investment</p>
              <h3 className="text-4xl font-black text-brand">₹{totalSpent.toLocaleString()}</h3>
              <div className="mt-4 h-1 w-12 bg-green-400 rounded-full"></div>
            </div>
          </div>

          <div className="bg-brand p-8 rounded-[2rem] shadow-xl text-white relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-2">Member Perks</h3>
              <p className="text-blue-100 text-sm opacity-80">You have unlocked premium support and flexible cancellation on all future bookings.</p>
            </div>
            {/* Decorative circles */}
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full transition-transform group-hover:scale-110"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;