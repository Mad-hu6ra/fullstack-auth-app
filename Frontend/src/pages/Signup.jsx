import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../services/api";
import { useAuth } from "../context/AuthContext";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Signup = () => {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await registerUser(formData);
      const userData = response.data.user || response.data;
      login(userData);
      alert("Signup successful!");
      navigate("/home");
    } catch (error) {
      console.error("Signup error:", error);
      alert(error.response?.data?.message || "Signup failed!");
    }
  };

  return (
  <div className="h-screen flex flex-col bg-gradient-to-br from-[#c4b5fd] via-[#a5b4fc] to-[#93c5fd] overflow-hidden">
      <Header />

      <div className="flex-1 flex items-center justify-center py-6 px-4">
  <div className="bg-white/90 backdrop-blur-lg px-6 py-8 rounded-3xl shadow-2xl w-full max-w-[85vw] flex flex-col items-center transition-all hover:shadow-indigo-200">
          <div className="w-full flex flex-col items-center justify-center min-h-[40vh]">
            <h1 className="text-3xl font-extrabold text-gray-800 mb-3 text-center">Employee Attendance</h1>
            <h2 className="text-lg font-medium text-gray-600 mb-8 text-center">Create an Account 📝</h2>

            <form onSubmit={handleSubmit} className="w-full flex flex-col items-center space-y-8">
              <div className="flex flex-col space-y-6 w-full items-center">
              <input
                type="text"
                placeholder="Full name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full max-w-[28rem] mx-auto px-4 py-2 text-[15px] border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm transition-all"
              />

              <input
                type="email"
                placeholder="Email address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full max-w-[28rem] mx-auto px-4 py-2 text-[15px] border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm transition-all"
              />

              <input
                type="password"
                placeholder="Create password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
                className="w-full max-w-[28rem] mx-auto px-4 py-2 text-[15px] border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm transition-all"
              />
            </div>

            <div className="w-full flex justify-center mt-2">
              <button
                type="submit"
                className="w-40 md:w-48 lg:w-56 bg-indigo-800 text-white font-semibold py-2 rounded-lg hover:bg-indigo-900 shadow-lg transition-colors duration-150"
              >
                Sign Up
              </button>
            </div>

            <p className="text-center text-gray-600 text-sm">Already have an account? <Link to="/" className="text-indigo-600 font-medium hover:text-indigo-800">Login</Link></p>
          </form>
        </div>
  </div>

  </div>

  <Footer />
    </div>
  );
};

export default Signup;
