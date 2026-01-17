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
    <nav className="navbar">
      <div className="logo" onClick={() => navigate("/")}>HotelBooking</div>
      <div className="links">
        {isLoggedIn && <Link to="/">Home</Link>}
        {isLoggedIn && <Link to="/hotels">Hotels</Link>}
        {isLoggedIn && <Link to="/my-bookings">My Bookings</Link>}
        {isLoggedIn && <Link to="/profile">Profile</Link>}
       
        {!isLoggedIn ? (
          <>
            <button onClick={() => navigate("/login")}>Login</button>
            <button onClick={() => navigate("/signup")}>Signup</button>
          </>
        ) : (
          <>
            <span className="username">Hi, {user?.name}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
