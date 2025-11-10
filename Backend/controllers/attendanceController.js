import Attendance from "../models/Attendance.js";

export const markAttendance = async (req, res) => {
  try {
    const { userId, status } = req.body;
    const date = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD format

    const record = await Attendance.create({ user: userId, date, status });
    res.status(201).json({ message: "Attendance marked", record });
  } catch (error) {
    res.status(500).json({ message: "Failed to mark attendance" });
  }
};

export const getAttendance = async (req, res) => {
  try {
    const { userId } = req.params;
    const records = await Attendance.find({ user: userId }).sort({ timestamp: -1 });
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch attendance" });
  }
};
