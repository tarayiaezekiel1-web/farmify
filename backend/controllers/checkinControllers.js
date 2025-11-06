import Checkin from "../models/checkinModel.js";

export const recordCheckin = async (req, res) => {
  try {
    const { workerId, farmId, spot } = req.body;

    if (!workerId || !spot) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const checkin = new Checkin({ workerId, spot });
    await checkin.save();

    res.status(201).json({ message: "Check-in recorded successfully", checkin });
  } catch (error) {
    console.error("Error recording check-in:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getAllCheckins = async (req, res) => {
  try {
    const checkins = await Checkin.find()
      .populate("workerId", "name email")
      
      .sort({ timestamp: -1 });

    res.json(checkins);
  } catch (error) {
    console.error("Error fetching check-ins:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
