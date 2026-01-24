import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signup } from "./auth";

const Signup = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    if (!username || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      const data = await signup(username, password);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      alert("Signup successful!");
      navigate("/login"); 
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-80px)] px-4">
      <div className="bg-white p-8 rounded-3xl shadow-2xl max-w-md w-full border border-gray-100 transform transition-all">
        <h1 className="text-3xl font-extrabold text-center mb-8 text-gray-800 tracking-tight">
          Create Account
        </h1>

        <div className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1 ml-1">Username</label>
            <input
              type="text"
              placeholder="Choose a username"
              className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand focus:border-transparent outline-none transition-all placeholder:text-gray-400"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1 ml-1">Password</label>
            <input
              type="password"
              placeholder="Create a password"
              className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand focus:border-transparent outline-none transition-all placeholder:text-gray-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button 
            onClick={handleSignup}
            className="w-full bg-brand hover:bg-brand-hover text-white font-bold py-4 rounded-xl shadow-lg shadow-brand/20 active:scale-[0.98] transition-all text-lg mt-2"
          >
            Sign Up
          </button>

          <p className="text-center text-gray-500 text-sm mt-4">
            Already have an account? 
            <button 
              onClick={() => navigate("/login")} 
              className="text-brand font-bold ml-1 hover:underline"
            >
              Log in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;