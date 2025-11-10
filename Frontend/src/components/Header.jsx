import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="w-full bg-white/60 backdrop-blur sticky top-0 z-30 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link to="/home" className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-teal-400 rounded-lg flex items-center justify-center text-white font-bold shadow-md ring-1 ring-indigo-100">
            {/* small calendar / clock icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <div className="text-sm font-extrabold text-gray-800">Employee Attendance</div>
          </div>
        </Link>

        <nav className="flex items-center space-x-4">
          {!user ? (
            <>
              <Link to="/" className="text-sm text-gray-700 hover:text-indigo-600">Login</Link>
              <Link to="/signup" className="text-sm font-medium bg-indigo-50 text-indigo-600 px-3 py-1 rounded-md border border-indigo-100 hover:bg-indigo-100">Sign up</Link>
            </>
          ) : (
            <>
              <span className="text-sm text-gray-600">Hi, <span className="font-semibold text-gray-800">{user.name}</span></span>
              <Link to="/home" className="text-sm text-gray-700 hover:text-indigo-600">Dashboard</Link>
              <button onClick={handleLogout} className="text-sm bg-white border border-gray-200 px-3 py-1 rounded-md hover:bg-gray-50">Logout</button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
