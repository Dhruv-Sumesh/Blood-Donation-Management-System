const db = require("../config/db");
const {
  getInventory,
  getIncomingRequests,
  updateRequestStatus,
  getDashboardStats,
} = require("../models/bloodBankModels");
const {
  listAppointmentsForBank,
  updateAppointmentStatusByBank,
} = require("../models/appointmentModels");

const dashboardRoute = async (req, res) => {
    try {
        const stats = await getDashboardStats(db, req.user.user_id);
        res.json({ success: true, stats });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", success: false });
    }
};

const inventoryRoute = async (req, res) => {
    try {
        const inventory = await getInventory(db, req.user.user_id);
        res.json({ success: true, inventory });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", success: false });
    }
};

const requestsRoute = async (req, res) => {
    try {
        const requests = await getIncomingRequests(db, req.user.user_id);
        res.json({ success: true, requests });
    } catch (error) {
        if(error.code === 'ER_NO_SUCH_TABLE') return res.status(500).json({message: "Missing Blood_Request table", success: false});
        console.error(error);
        res.status(500).json({ message: "Server error", success: false });
    }
};

const updateStatusRoute = async (req, res) => {
    try {
        const { status } = req.body;
        const requestId = req.params.id;
        
        await updateRequestStatus(db, requestId, req.user.user_id, status);
        res.json({ success: true, message: "Status updated" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", success: false });
    }
};

const donorAppointmentsRoute = async (req, res) => {
  try {
    const appointments = await listAppointmentsForBank(req.user.user_id);
    res.json({ success: true, appointments });
  } catch (error) {
    if (error.code === "ER_NO_SUCH_TABLE") {
      return res.json({ success: true, appointments: [] });
    }
    console.error(error);
    res.status(500).json({ message: "Server error", success: false });
  }
};

const donorAppointmentStatusRoute = async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ["CONFIRMED", "REJECTED", "COMPLETED", "CANCELLED"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }
    const n = await updateAppointmentStatusByBank(
      req.params.id,
      req.user.user_id,
      status
    );
    if (!n) {
      return res.status(404).json({ success: false, message: "Appointment not found" });
    }
    res.json({ success: true, message: "Status updated" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", success: false });
  }
};

module.exports = {
    dashboardRoute,
    inventoryRoute,
    requestsRoute,
    updateStatusRoute,
    donorAppointmentsRoute,
    donorAppointmentStatusRoute,
};
