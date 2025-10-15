import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Image from"../../Activity-3/Images/BackGround.jpg"
function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if the user exists and password matches
    const validUser = users.find(
      (user) => user.email === email && user.password === password
    );

    if (validUser) {
      alert("Login successful!");
      localStorage.setItem("loggedInUser", JSON.stringify(validUser));
      navigate("/home"); // Redirect to home page (you can change this route)
    } else {
      alert("Invalid email or password!");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-300">
      <div className="flex bg-white rounded-2xl shadow-lg overflow-hidden w-[800px]">
        
        {/* Left Section */}
        <div className="w-1/2 bg-[#FF725E] text-white flex flex-col items-center justify-center p-5">
          <div className="text-center">
            <img
              src={Image}
              alt="Register Illustration"
              className="w-100 mx-auto mb-6"
            />
            <h2 className="text-xl font-semibold">
              Start for free and get attractive offers.
            </h2>
          </div>
        </div>

        {/* Right Section */}
        <div className="w-1/2 p-10">
          <h1 className="text-3xl font-bold mb-2">Get started.</h1>
          <div className="flex space-x-2">
            <p className="text-gray-500 mb-6">You don't have an account?</p>

            <Link
              to="/register"
              className="text-[#FF725E] font-semibold hover:underline cursor-pointer"
            >
              Sign up
            </Link>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Email address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#FF725E]"
              />
            </div>

            <div className="mb-2">
              <label className="block text-gray-700 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-[#FF725E]"
              />
            </div>

            <div className="flex justify-between space-x-2 mb-10">
              <div className="flex space-x-2">
                <input type="checkbox" />
                <p>Remember me</p>
              </div>

              <p className="cursor-pointer text-[#ff5e4b]">Forgot Password</p>
            </div>

            <button
              type="submit"
              className="w-full bg-[#FF725E] text-white py-3 rounded-lg font-semibold hover:bg-[#ff5e4b] transition"
            >
              Sign in
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
