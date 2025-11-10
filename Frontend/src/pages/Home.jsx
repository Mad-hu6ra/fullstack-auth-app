import React, { useState, useEffect } from "react";
import { markAttendance, getAttendance } from "../services/api.js";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Home = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user?._id) fetchRecords();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const fetchRecords = async () => {
    try {
      setLoading(true);
      const res = await getAttendance(user._id);
      setRecords(res.data || []);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch attendance records 😢");
    } finally {
      setLoading(false);
    }
  };

  const handleMark = async (status) => {
    try {
      setLoading(true);
      await markAttendance({ userId: user._id, status });
      await fetchRecords();
    } catch (err) {
      console.error(err);
      alert("Failed to mark attendance 😕");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const formatTime = (ts) => {
    try {
      return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } catch (e) {
      return "--:--";
    }
  };

  return (
  <div className="min-h-screen bg-gradient-to-br from-[#c4b5fd] via-[#a5b4fc] to-[#93c5fd] flex flex-col">
      <Header />

      <div className="max-w-4xl mx-auto px-6 py-12 w-full flex-1">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-800">Hello, {user?.name || "Employee"} 👋</h1>
            <p className="text-sm text-gray-500">Track your daily attendance easily</p>
          </div>

          <div className="flex items-center space-x-3">
            <button onClick={handleLogout} className="inline-flex items-center gap-2 bg-white/90 text-gray-700 px-4 py-2 rounded-lg shadow hover:scale-[1.02] transition">Logout <span aria-hidden>🚪</span></button>
          </div>
        </div>

        <main className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <section className="md:col-span-1 bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border-l-4 border-indigo-50">
            <h2 className="text-lg font-semibold mb-3">Quick Actions</h2>
            <p className="text-sm text-gray-500 mb-4">Tap to mark your attendance</p>

            <div className="flex flex-col space-y-3 items-center">
              <button onClick={() => handleMark("IN")} disabled={loading} className="w-full md:w-52 bg-gradient-to-r from-green-400 to-green-500 text-white py-2 rounded-lg font-semibold shadow-md hover:from-green-600 hover:to-green-700 disabled:opacity-60 transition-colors">
                Mark IN
              </button>

              <button onClick={() => handleMark("OUT")} disabled={loading} className="w-full md:w-52 bg-gradient-to-r from-red-400 to-pink-400 text-white py-2 rounded-lg font-semibold shadow-md hover:from-red-600 hover:to-pink-600 disabled:opacity-60 transition-colors">
                Mark OUT
              </button>

              <button onClick={fetchRecords} className="w-full md:w-52 bg-white border border-gray-200 text-gray-700 py-2 rounded-lg font-medium shadow-sm hover:bg-indigo-50 hover:text-indigo-700 transition-colors">
                Refresh
              </button>
            </div>
          </section>

          <section className="md:col-span-2 bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border-l-4 border-indigo-50">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Attendance Log</h2>
              <p className="text-sm text-gray-500">{records.length} record{records.length !== 1 ? "s" : ""}</p>
            </div>

            {loading ? (
              <div className="py-12 text-center text-gray-500">Loading…</div>
            ) : records.length === 0 ? (
              <div className="py-12 text-center text-gray-500">No attendance records yet — mark IN to get started!</div>
            ) : (
              <ul className="space-y-3">
                {records.map((rec) => (
                  <li key={rec._id} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 shadow-sm">
                    <div>
                      <div className="text-sm text-gray-500">{rec.date}</div>
                      <div className="text-base font-medium text-gray-800">{rec.status} at {formatTime(rec.timestamp)}</div>
                    </div>
                    <div>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${rec.status === 'IN' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{rec.status}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default Home;
