import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../services/api";
import { useAuth } from "../context/AuthContext";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await loginUser(formData);
      const userData = response.data.user || response.data;
      login(userData);
      alert("Login successful!");
      navigate("/home");
    } catch (error) {
      console.error("Login error:", error);
      alert(error.response?.data?.message || "Login failed!");
    }
  };

  return (
  <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#c4b5fd] via-[#a5b4fc] to-[#93c5fd]">
      <Header />

      <main className="flex-1 flex items-center justify-center px-6 py-12">
        {/* Container that mimics the illustration: centered rounded card with avatar and decorative shapes */}
        <div className="relative w-full max-w-3xl mx-auto">
          <div className="mx-auto bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden">
            <div className="flex flex-col items-stretch">
              <div className="w-full p-8 md:p-12 flex items-center justify-center min-h-[40vh]">
                <div className="w-full flex flex-col items-center justify-center">
                  <div className="text-center mb-6 md:mb-8">
                    <h1 className="text-2xl font-extrabold text-gray-800">Employee Attendance</h1>
                    <p className="text-sm text-gray-500">Enter your credentials to access the dashboard.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="w-full flex flex-col items-center space-y-8">
                    <div className="w-full flex justify-center">
                      <label className="sr-only">Email</label>
                      <input
                        type="email"
                        placeholder="Email address"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="w-full max-w-[28rem] mx-auto px-4 py-2 text-[15px] border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm transition-all"
                      />
                    </div>
                    <br></br>

                    <div className="w-full flex justify-center space-y-8">
                      <label className="sr-only">Password</label>
                      <input
                        type="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        required
                        className="w-full max-w-[28rem] mx-auto px-4 py-2 text-[15px] border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm transition-all"
                      />
                    </div>

                    <div className="w-full flex justify-center mt-2 space-y-8">
                      <button
                        type="submit"
                        className="w-48 bg-indigo-800 text-white font-semibold py-2 rounded-lg hover:bg-indigo-900 shadow-lg transition-colors duration-150 space-y-8"
                      >
                        Log in
                      </button>
                    </div>

                    <p className="text-center text-gray-600 text-sm space-y-8">
                      New here? <Link to="/signup" className="text-indigo-600 font-medium hover:text-indigo-800">Create an account</Link>
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Login;


