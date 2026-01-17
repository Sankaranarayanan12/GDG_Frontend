// src/Pages/Auth/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "./auth"; // make sure this points to your fake auth

const Login = ({ setIsLoggedIn, setUser }) => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!username || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      // Call fake login API
      const data = await login(username, password);

      // Save token and user to localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // Update global state in App.jsx
      setIsLoggedIn(true);
      setUser(data.user);

      // Redirect to Home page
      navigate("/");
    } catch (err) {
      alert(err.message); // show error if credentials invalid
    }
  };

  return (
    <div className="home-card">
      <h1>Login</h1>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;
