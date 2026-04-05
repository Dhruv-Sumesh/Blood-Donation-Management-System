const {
  listBloodBanksForDonor,
  bankExists,
  createAppointment,
  listAppointmentsForDonor,
  cancelAppointmentByDonor,
} = require("../models/appointmentModels");

const listBanks = async (req, res) => {
  try {
    const banks = await listBloodBanksForDonor();
    res.json({ success: true, banks });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const bookAppointment = async (req, res) => {
  try {
    const donor_id = req.user.user_id;
    const { bank_id, appointment_date, time_slot, notes } = req.body;

    if (!bank_id || !appointment_date || !time_slot) {
      return res.status(400).json({
        success: false,
        message: "bank_id, appointment_date, and time_slot are required",
      });
    }

    if (!(await bankExists(bank_id))) {
      return res.status(400).json({ success: false, message: "Invalid blood bank" });
    }

    const d = new Date(appointment_date);
    if (Number.isNaN(d.getTime())) {
      return res.status(400).json({ success: false, message: "Invalid date" });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (d < today) {
      return res.status(400).json({
        success: false,
        message: "Appointment date must be today or later",
      });
    }

    const appointment_id = await createAppointment({
      donor_id,
      bank_id,
      appointment_date,
      time_slot,
      notes,
    });

    res.status(201).json({
      success: true,
      message: "Appointment booked",
      appointment_id,
    });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(400).json({
        success: false,
        message: "You already have this date and time slot at this bank",
      });
    }
    if (err.code === "ER_NO_SUCH_TABLE") {
      return res.status(500).json({
        success: false,
        message: "Database missing Donation_Appointment table — run backend/schema.sql",
      });
    }
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const listMyAppointments = async (req, res) => {
  try {
    const appointments = await listAppointmentsForDonor(req.user.user_id);
    res.json({ success: true, appointments });
  } catch (err) {
    if (err.code === "ER_NO_SUCH_TABLE") {
      return res.json({ success: true, appointments: [] });
    }
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const cancelMyAppointment = async (req, res) => {
  try {
    const affected = await cancelAppointmentByDonor(req.params.id, req.user.user_id);
    if (!affected) {
      return res.status(400).json({
        success: false,
        message: "Cannot cancel (not found or not pending)",
      });
    }
    res.json({ success: true, message: "Appointment cancelled" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = {
  listBanks,
  bookAppointment,
  listMyAppointments,
  cancelMyAppointment,
};
