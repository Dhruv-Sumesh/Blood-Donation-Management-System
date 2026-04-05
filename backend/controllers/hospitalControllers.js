const { getRequests, createRequest, getHospitalStats, getNearbyBanks } = require("../models/hospitalModels");

const dashboardRoute = async (req, res) => {
    try {
        const stats = await getHospitalStats(req.user.user_id);
        res.json({ success: true, stats: stats || { total_requests: 0, pending_requests: 0, fulfilled_requests: 0 } });
    } catch (error) {
        console.error("Dashboard Stats error:", error);
        res.status(500).json({ message: "Server error", success: false });
    }
};

const myRequestsRoute = async (req, res) => {
    try {
        const requests = await getRequests(req.user.user_id);
        res.json({ success: true, requests });
    } catch (error) {
        console.error("My requests error:", error);
        res.status(500).json({ message: "Server error", success: false });
    }
};

const newRequestRoute = async (req, res) => {
    try {
        const { bank_id, blood_grp, units_needed, urgency_level } = req.body;
        
        if (!bank_id || !blood_grp || !units_needed) {
            return res.status(400).json({ message: "Missing required fields", success: false });
        }

        await createRequest(req.user.user_id, bank_id, blood_grp, units_needed, urgency_level || 'NORMAL');
        res.status(201).json({ message: "Request placed successfully", success: true });
    } catch (error) {
        if (error.code === 'ER_NO_SUCH_TABLE') {
            console.log("Database schema needs update: Missing Blood_Request table.");
            return res.status(500).json({ message: "Database schema incomplete", success: false });
        }
        console.error("New request error:", error);
        res.status(500).json({ message: "Server error", success: false });
    }
};

const nearbyBanksRoute = async (req, res) => {
    try {
        const banks = await getNearbyBanks();
        res.json({ success: true, banks });
    } catch (error) {
        console.error("Nearby banks error:", error);
        res.status(500).json({ message: "Server error", success: false });
    }
};

module.exports = {
    dashboardRoute,
    myRequestsRoute,
    newRequestRoute,
    nearbyBanksRoute
};
