const Appointment = require("../models/Appointment");

// Book appointment
exports.bookAppointment = async (req, res) => {
  try {
    const { doctorId, date, time } = req.body;
    const patientId = req.user.id;

    const appointment = await Appointment.create({
      patientId,
      doctorId,
      date,
      time,
      status: "scheduled"
    });

    res.status(201).json({
      message: "Appointment Booked Successfully",
      appointment
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all appointments
exports.getAppointments = async (req, res) => {
  try {
    const userId = req.user.id;
    const role = req.user.role;

    let filter = {};

    if (role === "patient") {
      filter.patientId = userId;
    }

    if (role === "doctor") {
      filter.doctorId = userId;
    }

    const appointments = await Appointment.find(filter)
      .populate("patientId", "name email")
      .populate("doctorId", "name email");
    res.json(appointments);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cancel appointment
exports.cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: "cancelled" },
      { new: true }
    );

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.json({ message: "Appointment Cancelled Successfully", appointment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};