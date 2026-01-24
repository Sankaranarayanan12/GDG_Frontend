import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ isLoggedIn, user, setIsLoggedIn }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <Link to="/" className="text-2xl font-black text-brand tracking-tighter">
            Hotel<span className="text-gray-900">Booking</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-600 hover:text-brand font-bold transition-colors">Home</Link>
            <Link to="/hotels" className="text-gray-600 hover:text-brand font-bold transition-colors">Hotels</Link>
            <Link to="/my-bookings" className="text-gray-600 hover:text-brand font-bold transition-colors">My Bookings</Link>
            <Link to="/profile" className="text-gray-600 hover:text-brand font-bold transition-colors">Profile</Link>
          </div>

          {/* User Section */}
          <div className="flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <span className="text-sm font-bold text-gray-700 hidden sm:inline">
                  Hi, <span className="text-brand">{user?.username}</span>
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-gray-100 hover:bg-red-50 hover:text-red-600 text-gray-700 px-5 py-2 rounded-xl font-bold transition-all text-sm"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="bg-brand text-white px-6 py-2 rounded-xl font-bold hover:bg-brand-hover transition-all"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;