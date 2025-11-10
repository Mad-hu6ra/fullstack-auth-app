import React from "react";

const Footer = () => {
  return (
    <footer className="w-full mt-12 py-6 text-center text-sm text-gray-500">
      <div className="max-w-6xl mx-auto px-6">
        <div>© {new Date().getFullYear()} Employee Attendance Tracker</div>
      </div>
    </footer>
  );
};

export default Footer;
