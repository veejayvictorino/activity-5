import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Image from"../../Activity-3/Images/BackGround.jpg"
function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password || !confirmPassword) {
      alert("Please fill out all fields!");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // Get existing users from localStorage or create a new array
    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];

    // Check if email is already registered
    const userExists = existingUsers.some((user) => user.email === email);
    if (userExists) {
      alert("Email already registered!");
      return;
    }

    // Add new user
    const newUser = { email, password };
    existingUsers.push(newUser);

    // Save back to localStorage
    localStorage.setItem("users", JSON.stringify(existingUsers));

    alert("Registration successful! You can now log in.");
    navigate("/"); 
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-300">
      <div className="flex bg-white rounded-2xl shadow-lg overflow-hidden w-[900px]">
        {/* Left Section */}
        <div className="w-1/2 bg-[#FF725E] text-white flex flex-col items-center justify-center ">
          <div className="text-center">
            <img
              src={Image}
              alt="Register Illustration"
              className="w-200 h-100 object-contain mb-6"
            />
            <h2 className="text-2xl text-gray-200 font-semibold">
            Sign up now to get more exclusive offers!
          </h2>
          </div>
        </div>

        {/* Right Section */}
        <div className="w-1/2 p-10">
          <h1 className="text-3xl font-bold mb-2">Create an account</h1>
          <p className="text-gray-500 mb-6">
            Already have an account?{" "}
            <Link
              to="/"
              className="text-[#FF725E] font-semibold hover:underline"
            >
              Log in
            </Link>
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Email address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#FF725E]"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-[#FF725E]"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-[#FF725E]"
              />
            </div>

            <div className="flex items-start mb-6">
              <input type="checkbox" className="mr-2 mt-1" />
              <p className="text-sm text-gray-500">
                I agree to Platform’s{" "}
                <a href="#" className="text-[#FF725E] font-medium">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" className="text-[#FF725E] font-medium">
                  Privacy Policy
                </a>.
              </p>
            </div>

            <button
              type="submit"
              className="w-full bg-[#FF725E] text-white py-3 rounded-lg font-semibold hover:bg-[#ff5e4b] transition"
            >
              Register
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;
